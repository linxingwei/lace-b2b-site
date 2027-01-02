const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{webcrypto}=require('node:crypto');
function zip(files,name='sample.zip'){
 const local=[],central=[];let off=0;for(const [filename,data] of files){const fname=Buffer.from(filename),raw=Buffer.from(data);
  const l=Buffer.alloc(30);l.writeUInt32LE(0x04034b50);l.writeUInt16LE(20,4);l.writeUInt16LE(0x800,6);l.writeUInt32LE(raw.length,18);l.writeUInt32LE(raw.length,22);l.writeUInt16LE(fname.length,26);local.push(l,fname,raw);
  const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(0x800,8);c.writeUInt32LE(raw.length,20);c.writeUInt32LE(raw.length,24);c.writeUInt16LE(fname.length,28);c.writeUInt32LE(off,42);central.push(c,fname);off+=l.length+fname.length+raw.length;
 }
 const cd=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(files.length,8);end.writeUInt16LE(files.length,10);end.writeUInt32LE(cd.length,12);end.writeUInt32LE(off,16);
 const blob=new Blob([...local,cd,end]);Object.defineProperty(blob,'name',{value:name});return blob;
}
(async()=>{
 const root=fs.existsSync(path.join(__dirname,'../public/catalog-admin/index.html'))?'public':'dist';
 const brand=root==='public'?'lace':'bra',goodTitle=brand==='lace'?'01-刺绣蕾丝':'01-无痕文胸';
 const html=fs.readFileSync(path.join(__dirname,'..',root,'catalog-admin/index.html'),'utf8'),script=html.split('<script>\n').pop().split('</script>')[0];new vm.Script(script);
 const zipParser=script.slice(script.indexOf('async function unpackZip('),script.indexOf('async function xlsx('));
 const packCode=script.slice(script.indexOf('function isPackImage('),script.indexOf('async function importRows('));
 const products=[],selected=new Set(),fields={packNotice:{}};
 const ctx=vm.createContext({console,Blob,Uint8Array,DataView,TextDecoder,TextEncoder,DecompressionStream,crypto:webcrypto,KEY:brand,brand:{prefix:brand==='lace'?'VL':'CM'},products,selected,$:k=>fields[k],classifyDxb:()=> 'Test Category',create:seed=>({...seed,id:'id-'+seed.sku}),store:async()=>{},openProduct(){},renderList(){},message(){},fileData:async b=>new Uint8Array(await b.arrayBuffer()),toWebp:async bytes=>{if(bytes[0]===255)throw Error('invalid mock image');return {data:'data:image/webp;base64,'+Buffer.from(bytes).toString('base64'),alt:''}}});
 vm.runInContext(zipParser+'\n'+packCode,ctx);
 ctx.input=zip([['batch/'+goodTitle+'/01.jpg',[1,2]],['batch/'+goodTitle+'/02.png',[2,3]],['batch/'+goodTitle+'/duplicate.png',[1,2]],['batch/SKU123/01.webp',[3,4]],['batch/SKU123/bad.jpg',[255]],['__MACOSX/foo.jpg',[9]],['readme.txt',[10]]]);
 let r=await vm.runInContext("importImagePack(input,'folders',true)",ctx);assert.equal(r.added,2);assert.equal(r.duplicatesImages,1);assert.equal(r.invalid,1);assert.equal(r.missingTitles,1);assert.equal(products.length,2);assert.equal(selected.size,2);assert(products.every(p=>!p.authorized&&!p.reviewed&&p.images.every(i=>i.englishClean===false)));assert(products.some(p=>p.sourceTitle.includes(brand==='lace'?'刺绣蕾丝':'无痕文胸')));assert(products.some(p=>p.packLabel==='SKU123'&&!p.sourceTitle));
 r=await vm.runInContext("importImagePack(input,'folders',true)",ctx);assert.equal(r.added,0);assert.equal(r.duplicates,2);
 ctx.flat=zip([['one.jpg',[10]],['two.png',[11]]]);
 await assert.rejects(vm.runInContext("importImagePack(flat,'folders',true)",ctx),/根目录图片/);
 r=await vm.runInContext("importImagePack(flat,'files',false)",ctx);assert.equal(r.added,2);
 ctx.bad=zip([['../bad/01.jpg',[10]]]);
 await assert.rejects(vm.runInContext("importImagePack(bad,'folders',true)",ctx),/不安全/);
 ctx.many=zip(Array.from({length:8},(_,i)=>['product/'+i+'.png',[32+i]]),'one.zip');
 r=await vm.runInContext("importImagePack(many,'single',false)",ctx);assert.equal(r.added,1);assert.equal(r.excess,2);assert.equal(products[0].images.length,6);
 console.log('PASS '+brand+': image ZIP extraction, folder grouping, one-photo grouping, duplicate detection, optional names, limits, unsafe path rejection, local-only drafts and image review.');
})().catch(e=>{console.error(e);process.exit(1)})

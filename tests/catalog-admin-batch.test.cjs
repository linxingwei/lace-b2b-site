const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm'), path=require('node:path');
(async()=>{for(const [brand,dir] of (fs.existsSync(path.join(__dirname,'../public/catalog-admin/index.html'))?[['lace','public']]:[['bra','dist']])){
 const html=fs.readFileSync(path.join(__dirname,'..',dir,'catalog-admin/index.html'),'utf8');
 const script=html.split('<script>\n').pop().split('</script>')[0];new vm.Script(script);
 const source=script.slice(script.indexOf('function publishIssues('),script.indexOf("$('quickBatch').onclick"));
 const data={title:'Example wholesale trim',meta:'A verified product reference for wholesale quotation.',description:'A product reference supports sampling and specification confirmation before placing a wholesale order.',keywords:'wholesale trim'};
 const make=(sku,hasCopy=false,bad=false)=>({sku,id:sku,sourceTitle:'Verified item '+sku,category:'Lace Trim',notes:'Verified item only',specs:'',images:[],candidates:[bad?'https://example.com/bad':'https://example.com/ok'],authorized:false,reviewed:false,...(hasCopy?data:{})});
 const items=[make('TEST-01'),make('TEST-02',true),make('TEST-03',false,true)];
 const fields={batchAuth:{checked:true},batchAI:{checked:true},batchImageCount:{value:'1'},batchStatus:{},batchSubmit:{}};
 const calls=[],stored=[],context=vm.createContext({console,products:items,current:items[0],selected:new Set(),slug:s=>s.toLowerCase().replace(/[^a-z0-9-]/g,'-'),confirm:()=>true,$:k=>fields[k],api:async(action,args)=>{calls.push({action,args});if(action==='check_auth')return {};if(action==='image'){if(args.url.endsWith('bad'))throw Error('blocked image');return {data:'mock'}}if(action==='ai')return data;if(action==='publish'){assert.equal(args.products.length,2);for(const p of args.products){assert(p.reviewed&&p.authorized&&p.images.every(im=>im.englishClean));assert.equal(p.specs,'')}return {commit:'123456789012345'};}throw Error('unexpected action')},toWebp:async()=>({data:'data:image/webp;base64,abc',alt:''}),store:async(p)=>{stored.push(p.id)},renderList(){},renderPreview(){},openProduct(){},message(){}});
 vm.runInContext(source+'\nrenderBatch=()=>{};batchItems=products;',context);
 await vm.runInContext('prepareBatch()',context);
 assert.equal(calls.filter(x=>x.action==='ai').length,1);assert.equal(calls.filter(x=>x.action==='image').length,3);
 assert.equal(vm.runInContext('publishIssues(batchItems[2],{review:false}).includes("需要 1–6 张已导入图片")',context),true);
 await vm.runInContext('prepareBatch()',context);
 assert.equal(calls.filter(x=>x.action==='ai').length,1);assert.equal(calls.filter(x=>x.action==='image').length,4);
 await vm.runInContext('batchApproved=new Set(products.map(p=>p.id));submitBatch()',context);
 assert.equal(calls.filter(x=>x.action==='publish').length,1);assert.equal(items.filter(p=>p.published).length,2);assert.equal(items[2].published,undefined);
 console.log('PASS '+brand+': frontend JS syntax, batch workflow mocked images/AI/publish, skips bad image, no repeated AI, review enforced, blank specs accepted.');
}})().catch(e=>{console.error(e);process.exit(1)})

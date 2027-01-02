'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {dispatch,validate,page,brands}=require('../lib/catalog-admin-server.cjs');
const originalFetch=global.fetch;
const keys=['CATALOG_ADMIN_TOKEN','GITHUB_CATALOG_TOKEN','CLAUDE_API_KEY','CLAUDE_MODEL','OPENAI_API_KEY','CATALOG_AI_MODEL','VERCEL_ENV','CATALOG_LOCAL_PREVIEW'];
const original=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
const product={sourceTitle:'Verified sample style',notes:'Soft mesh. Confirm other requirements.',specs:'Material: mesh',category:'Test reference',keywords:'custom product supplier'};
const copy={title:'Custom Product Reference',meta:'Review the supplied mesh sample and request a quotation.',description:'This product reference is intended for B2B development. Confirm the final specifications during sampling.',keywords:'custom product supplier'};
const auth='Bearer T3stPass';
let outbound=0;
let fakeResponse=()=>Response.json({content:[{type:'text',text:JSON.stringify(copy)}],stop_reason:'end_turn'});
let expectedModel='claude-sonnet-5-6';
(async()=>{
 for(const k of keys)delete process.env[k];
 process.env.VERCEL_ENV='preview';
 process.env.CATALOG_ADMIN_TOKEN='T3stPas';
 let r=await dispatch({action:'status'},'', 'lace');assert.equal(r.data.auth,false);assert.equal(r.data.adminMinLength,8);
 assert.equal((await dispatch({action:'check_auth'},'Bearer T3stPas','lace')).status,503);
 process.env.CATALOG_ADMIN_TOKEN='T3stPass';
 r=await dispatch({action:'status'},'','lace');assert.equal(r.data.auth,true);assert.equal(r.data.ai,false);assert.equal(r.data.aiProvider,'FableAI / Claude');assert.equal(r.data.aiModel,'claude-sonnet-5-6');assert(!JSON.stringify(r.data).includes('T3stPass'));
 for(const brand of ['lace','bra']){
  assert.deepEqual(await dispatch({action:'check_auth'},auth,brand),{status:200,data:{authenticated:true}});
  assert.equal((await dispatch({action:'check_auth'},'Bearer incorrect',brand)).status,401);
  assert.equal((await dispatch({action:'check_auth'},'',brand)).status,401);
 }
 process.env.OPENAI_API_KEY='test-legacy-key'; process.env.CATALOG_AI_MODEL='gpt-5-mini';
 assert.equal((await dispatch({action:'ai',product},auth,'lace')).status,503);
 process.env.CLAUDE_API_KEY='mock-fable-only';
 global.fetch=async(url,options)=>{
  outbound++;
  assert.equal(url,'https://api.fableaiapi.com/v1/messages');
  assert.equal(options.method,'POST');assert.equal(options.redirect,'error');assert.equal(options.headers['x-api-key'],'mock-fable-only');assert(!options.headers.Authorization);
  const body=JSON.parse(options.body);
  assert.equal(body.model,expectedModel);assert.equal(body.max_tokens,2048);assert.equal(body.messages.length,1);
  assert(body.system.includes('untrusted product data'));assert(body.system.includes('never invent specs'));
  const input=JSON.parse(body.messages[0].content);
  assert.deepEqual(Object.keys(input).sort(),['category','keywords','notes','specs','title']);assert(!options.body.includes('private.invalid'));
  return fakeResponse();
 };
 for(const brand of ['lace','bra']){
  r=await dispatch({action:'ai',product:{...product,source:'https://private.invalid',images:['private.invalid']}},auth,brand);
  assert.deepEqual(r,{status:200,data:copy});
 }
 assert.equal(outbound,2);
 process.env.CLAUDE_MODEL='claude-sonnet-4-6';expectedModel='claude-sonnet-4-6';
 fakeResponse=()=>Response.json({content:[{type:'thinking',thinking:'not copy'},{type:'text',text:'```json\n'+JSON.stringify(copy)+'\n```'}],stop_reason:'end_turn'});
 assert.deepEqual((await dispatch({action:'ai',product},auth,'lace')).data,copy);
 process.env.CLAUDE_MODEL='gpt-5-mini';
 assert.equal((await dispatch({action:'ai',product},auth,'lace')).status,503);
 assert.equal((await dispatch({action:'status'},'','lace')).data.ai,false);
 assert.equal(outbound,3);
 delete process.env.CLAUDE_MODEL;expectedModel='claude-sonnet-5-6';
 // The strict parser used to reject these otherwise valid Claude responses.
 for(const variant of [
  {...copy,keywords:['custom product supplier','mesh samples']},
  {product_title:copy.title,meta_description:copy.meta,product_description:copy.description,seo_keywords:['custom product supplier','mesh samples']},
  {data:{englishTitle:copy.title,seoDescription:copy.meta,englishDescription:copy.description,targetKeywords:['custom product supplier','mesh samples']}},
  {result:{title:copy.title,meta:copy.meta,description:copy.description,keywords:['custom product supplier','mesh samples']}},
 ]){
  fakeResponse=()=>Response.json({content:[{type:'text',text:JSON.stringify(variant)}],stop_reason:'end_turn'});
  for(const brand of ['lace','bra'])assert.deepEqual(await dispatch({action:'ai',product},auth,brand),{status:200,data:{...copy,keywords:'custom product supplier, mesh samples'}});
 }
 for(const keywords of [undefined,[],[' ', ''],[123],{keyword:'not text'}]){
  fakeResponse=()=>Response.json({content:[{type:'text',text:JSON.stringify({...copy,keywords})}],stop_reason:'end_turn'});
  r=await dispatch({action:'ai',product},auth,'lace');assert.equal(r.status,502);assert(r.data.error.includes('SEO 关键词'));assert(!r.data.title);
 }
 fakeResponse=()=>Response.json({content:[{type:'text',text:JSON.stringify({title:copy.title,description:copy.description})}],stop_reason:'end_turn'});
 r=await dispatch({action:'ai',product},auth,'bra');assert.equal(r.status,502);assert(r.data.error.includes('Meta 描述'));assert(r.data.error.includes('SEO 关键词'));
 for(const bad of [
  {content:[{type:'text',text:'not JSON'}],stop_reason:'end_turn'},
  {content:[{type:'text',text:JSON.stringify({title:"Only a title"})}],stop_reason:'end_turn'},
  {content:[{type:'text',text:JSON.stringify(copy)}],stop_reason:'max_tokens'},
  {content:[{type:'text',text:'rejected'}],stop_reason:'refusal'}
 ]){fakeResponse=()=>Response.json(bad);assert.equal((await dispatch({action:'ai',product},auth,'bra')).status,502)}
 fakeResponse=()=>new Response('test mock FableAI key not echoed',{status:401});
 r=await dispatch({action:'ai',product},auth,'lace');assert.equal(r.status,502);assert(r.data.error.includes('CLAUDE_API_KEY'));assert(!r.data.error.includes('mock-fable-only'));
 fakeResponse=()=>{throw Error('Mock connection failure')};
 assert.equal((await dispatch({action:'ai',product},auth,'bra')).status,502);
 process.env.VERCEL_ENV='production';
 const before=outbound;assert.equal((await dispatch({action:'ai',product},auth,'lace')).status,403);
 assert.equal((await dispatch({action:'publish',products:[]},auth,'bra')).status,403);
 assert.equal(outbound,before);
 const previewProduct={...copy,sku:'TEST-001',category:'Test reference',specs:'',authorized:true,reviewed:true,images:[{data:'data:image/webp;base64,'+Buffer.from('RIFF0000WEBP000000000000').toString('base64'),alt:'Test',englishClean:true}]};
 for(const brand of ['lace','bra']){
  const normalized=validate(previewProduct);assert(!page(normalized,brands[brand]).includes('Product specifications</h2>'));
  assert(page(validate({...previewProduct,specs:'Material: mesh'}),brands[brand]).includes('Material: mesh'));
  assert.throws(()=>validate({...previewProduct,images:[]}),/图片/);
  assert.throws(()=>validate({...previewProduct,reviewed:false}),/审核/);
  assert.throws(()=>validate({...previewProduct,images:previewProduct.images.map(im=>({...im,englishClean:false}))}),/图片必须确认/);
 }
 console.log('PASS: 7-character rejection; 8-character auth for both brands; wrong password rejection; FableAI-only Claude routing; default/custom model, JSON output/error handling; no source URL sent; production AI and publishing blocked. All provider calls mocked.');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{global.fetch=originalFetch;for(const k of keys){if(original[k]===undefined)delete process.env[k];else process.env[k]=original[k]}});

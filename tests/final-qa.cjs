const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
 const context=await browser.newContext({viewport,reducedMotion:'reduce'});
 const page=await context.newPage();
 const errors=[],missing=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:8080')&&r.status()>=400)missing.push(r.url());});
 await context.route('**/*',route=>{const u=route.request().url();if(u.startsWith('http://127.0.0.1:8080'))return route.continue();external.push(u);return route.abort();});
 await page.goto('http://127.0.0.1:8080/');
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.equal(await page.locator('#catalog-grid article').count(),22);
 assert.equal(await page.locator('#catalog-grid article:visible').count(),6);
 await page.locator('.catalog-toggle').click();
 assert.equal(await page.locator('#catalog-grid article:visible').count(),22);
 await page.locator('.catalog-toggle').click();
 assert.equal(await page.locator('#catalog-grid article:visible').count(),6);
 assert.equal(external.length,0,'No third-party requests before consent');
 await page.getByRole('button',{name:'Decline',exact:true}).click();
 await page.locator('[data-lang=lt]').click();
 await page.waitForURL('**/lt/');
 assert.equal(await page.locator('html').getAttribute('lang'),'lt');
 assert.equal(await page.locator('#catalog-grid article').count(),22);
 assert.equal(await page.locator('#catalog-grid article:visible').count(),6);
 await page.locator('.catalog-toggle').click();
 assert.equal(await page.locator('#catalog-grid article:visible').count(),22);
 await page.locator('.catalog-toggle').click();
 assert.equal(await page.locator('#catalog-grid article:visible').count(),6);
 assert.equal(await page.locator('iframe[src]').count(),0);
 for(const path of ['/','/lt/']){
 await page.goto('http://127.0.0.1:8080'+path);
 const bad=await page.evaluate(async()=>{const failures=[];for(const img of document.querySelectorAll('img[src]')){const r=await fetch(img.src);if(!r.ok)failures.push(img.src);}return failures;});
 assert.deepEqual(bad,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'No horizontal overflow '+path);
 }
 await page.locator('#privacy-settings').click();
 await page.getByRole('button',{name:'Sutinku',exact:true}).click();
 assert.ok(await page.evaluate(()=>window.dataLayer.some(x=>x[0]==='event'&&x[1]==='page_view')));
 await page.locator('#privacy-settings').click();
 await page.getByRole('button',{name:'Atsisakau',exact:true}).click();
 assert.equal(await page.evaluate(()=>window['ga-disable-G-TCLV63T1YZ']),true);
 assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
 console.log('PASS',viewport);
 await context.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

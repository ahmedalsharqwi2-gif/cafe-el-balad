const { chromium } = require('playwright-core');
const CHROME='/home/sandbox/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://127.0.0.1:8099/',{waitUntil:'load'}); await sleep(400);
  await p.screenshot({path:'/home/sandbox/shots/d-start-ar.png'});
  await p.click('#startLang'); await sleep(300);
  await p.screenshot({path:'/home/sandbox/shots/d-start-en.png'});
  await p.click('#startLang'); await sleep(200);
  await p.click('#startBtn'); await sleep(400);
  await p.screenshot({path:'/home/sandbox/shots/d-tutorial.png'});
  for(let i=0;i<6;i++){const t=p.locator('#tutNext'); if(!(await t.count())||!(await t.first().isVisible()))break; await t.first().click().catch(()=>{}); await sleep(150);}
  await sleep(3300);
  await p.screenshot({path:'/home/sandbox/shots/d-game-1440.png'});
  await p.close();
  const p2=await b.newPage({viewport:{width:1920,height:1080}});
  await p2.goto('http://127.0.0.1:8099/',{waitUntil:'load'}); await sleep(300);
  await p2.click('#startBtn'); await sleep(300);
  for(let i=0;i<6;i++){const t=p2.locator('#tutNext'); if(!(await t.count())||!(await t.first().isVisible()))break; await t.first().click().catch(()=>{}); await sleep(150);}
  await sleep(3300);
  await p2.screenshot({path:'/home/sandbox/shots/d-game-1920.png'});
  console.log('done');
  await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});

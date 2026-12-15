const {chromium}=require('playwright');
const url=process.argv[2], out=process.argv[3], widths=(process.argv[4]||'320,375,414,600,768,900,1024,1180,1280,1366,1440,1920').split(',').map(Number), locales=(process.argv[5]||'en,pt').split(',');
// leaf elements whose boxes should never collide with each other
const SEL=['.header__logo','.navlink','.header .iconbtn','.burger','.hero__name','.hero__work','.toolbar','.hero__title','.selbox','.like','.keepgoing','.pencircle',
'.section-head .h2','.pointers','.section-head__note','.case__eyebrow','.case__title','.case__tags','.case__cta','.case__media','.cases__dot','.scrollbadge',
'.about__head','.jobs','.resume','.about__interests .h3','.gallery','.marquee','.contact__title .h2','.contact__lights','.avatar','.email','.contact__link','.btt','.contact__socials','.contact__sign','.ruler'];
const ALLOWED=[['.hero__title','.pencircle'],['.hero__title','.ruler'],['.ruler','.pencircle']];
(async()=>{const b=await chromium.launch();
for(const loc of locales) for(const w of widths){
  const c=await b.newContext({viewport:{width:w,height:w<700?800:900},deviceScaleFactor:1,hasTouch:w<900,isMobile:w<900});
  const p=await c.newPage(); await p.addInitScript(l=>localStorage.setItem('locale',l),loc);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(url); await p.waitForTimeout(4300);
  const H=await p.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<H;y+=400){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(120);}
  await p.waitForTimeout(1200); await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(900);
  const res=await p.evaluate(([SEL,ALLOWED])=>{
    const vw=document.documentElement.clientWidth, sy=window.scrollY;
    const items=[];SEL.forEach(s=>document.querySelectorAll(s).forEach((e,i)=>{const r=e.getBoundingClientRect();const st=getComputedStyle(e);if(r.width&&r.height&&st.display!=='none'&&st.visibility!=='hidden'&&+st.opacity!==0)items.push({s:s+(i?'#'+i:''),base:s,l:r.left,t:r.top+sy,r:r.right,b:r.bottom+sy,el:e,fixed:!!e.closest('.header,.ruler')})}));
    const ov=[];
    for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],c=items[j];
      if(a.el.contains(c.el)||c.el.contains(a.el))continue; if(a.fixed||c.fixed)continue;
      if(ALLOWED.some(([x,y])=>(a.base===x&&c.base===y)||(a.base===y&&c.base===x)))continue;
      if(a.el.closest('.case-sticky')&&c.el.closest('.case-sticky')&&a.el.closest('.case-sticky')!==c.el.closest('.case-sticky'))continue;
      const ix=Math.min(a.r,c.r)-Math.max(a.l,c.l), iy=Math.min(a.b,c.b)-Math.max(a.t,c.t);
      if(ix>2&&iy>2)ov.push(`${a.s} x ${c.s} (${Math.round(ix)}x${Math.round(iy)})`);}
    const wide=[];document.querySelectorAll('main *, footer *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>vw+1||r.left<-1)&&!e.closest('.marquee,.case__media,.hero__art,.shot__media'))wide.push((e.className.baseVal??e.className)+' '+Math.round(r.left)+'..'+Math.round(r.right))});
    // text clipped/wrapped badly: single words breaking
    return {sw:document.documentElement.scrollWidth,vw,ov,wide:wide.slice(0,8)};
  },[SEL,ALLOWED]);
  console.log(`${loc} ${w}: sw=${res.sw} ov=${JSON.stringify(res.ov)} wide=${JSON.stringify(res.wide)} err=${JSON.stringify(errs)}`);
  if(loc===locales[0]) await p.screenshot({path:`${out}/${w}.png`,fullPage:true});
  await c.close();}
await b.close();})();

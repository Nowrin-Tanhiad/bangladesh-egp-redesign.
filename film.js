const clamp = (value, min = 0, max = 1) => Math.max(min,Math.min(max,value));
const ease = value => value*value*(3-2*value);
const segment = (value, from, to) => ease(clamp((value-from)/(to-from)));
const fract = value => value-Math.floor(value);
const noise = seed => fract(Math.sin(seed*91.731+17)*53421.967);

function drawingSurface(canvas) {
  const width=canvas.clientWidth;
  const height=canvas.clientHeight;
  if (!width || !height) return null;
  const scale=Math.min(devicePixelRatio || 1,1.5);
  const pixelsWide=Math.round(width*scale);
  const pixelsHigh=Math.round(height*scale);
  if (canvas.width!==pixelsWide || canvas.height!==pixelsHigh) {
    canvas.width=pixelsWide;
    canvas.height=pixelsHigh;
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,width,height);
  return {ctx,width,height};
}

function drawRiver(canvas, time, boatX, boatY, boatOpacity) {
  const surface=drawingSurface(canvas);
  if (!surface) return;
  const {ctx,width,height}=surface;
  for (let i=0;i<88;i++) {
    const depth=noise(i+9);
    const y=height*(.5+depth*.51);
    const x=width*fract(noise(i+217)+time*.009*(.7+depth));
    const flicker=(Math.sin(i*3.82+time*(.9+depth)*1.6)+1)/2;
    const distance=1.1+depth*depth*width*.043*noise(i+71);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+distance*.46,y-flicker*(.5+depth*1.5),x+distance,y-.22);
    ctx.lineWidth=.38+depth*1.05;
    ctx.strokeStyle=`rgba(${i%5===0?'241,181,117':'152,193,206'},${(.015+depth*.23)*flicker})`;
    ctx.stroke();
  }
  const x=boatX*width;
  const y=boatY*height;
  const reach=Math.min(width*.15,165);
  for (let i=0;i<7;i++) {
    const span=fract(time*.28+i/7);
    const tail=x-34-reach*span;
    ctx.beginPath();
    ctx.moveTo(tail,y+span*8);
    ctx.quadraticCurveTo(tail-reach*.16,y+span*17,tail-reach*.35,y+span*21);
    ctx.lineWidth=1.2-span*.7;
    ctx.strokeStyle=`rgba(215,217,170,${(1-span)*.39*boatOpacity})`;
    ctx.stroke();
  }
}

function drawPump(canvas,time,flow) {
  const surface=drawingSurface(canvas);
  if (!surface || flow<.008) return;
  const {ctx,width,height}=surface;
  const tight=width<720;
  const scale=Math.max(width/1672,height/941);
  const x0=.426*1672*scale-(1672*scale-width)*(tight?.48:.50);
  const y0=.663*941*scale-(941*scale-height)*.55;
  const distance=width*(tight?.20:.094)*(.25+flow*.75);
  const fall=height*(tight?.24:.16)*(.5+flow*.5);
  const streamWidth=Math.max(7,Math.min(20,width*.014))*(.18+flow*.82);
  ctx.globalAlpha=.25+flow*.75;
  const jetCenter=u=>y0-fall*.1*u+fall*u*u;
  ctx.beginPath();
  for(let step=0;step<=24;step++) {
    const u=step/24;
    const spread=streamWidth*(.36+.3*u+Math.sin(time*6-u*16)*.1);
    const x=x0-distance*u;
    const y=jetCenter(u)-spread*.54;
    if(step===0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  }
  for(let step=24;step>=0;step--) {
    const u=step/24;
    const spread=streamWidth*(.4+.45*u+Math.sin(time*8-u*19)*.12);
    ctx.lineTo(x0-distance*u,jetCenter(u)+spread);
  }
  ctx.closePath();
  const waterTone=ctx.createLinearGradient(x0,y0,x0-distance,y0+fall);
  waterTone.addColorStop(0,'#b2d7d4b8');
  waterTone.addColorStop(.43,'#cceddfb6');
  waterTone.addColorStop(1,'#d3e6d13a');
  ctx.fillStyle=waterTone;
  ctx.fill();
  for(let i=0;i<74;i++){
    const u=fract(time*(i<40?.92:.68)+i*.618);
    const varied=noise(i+177)-.5;
    const x=x0-distance*u*(1+varied*.27);
    const y=y0-fall*.1*u+fall*u*u*(1+varied*.28);
    const size=.65+noise(i+18)*1.75;
    ctx.beginPath();
    ctx.moveTo(x+size*(1-u),y-size*(u+.3));
    ctx.lineTo(x-size*(1-u),y+size*u);
    ctx.lineWidth=size*.83;
    ctx.strokeStyle=`rgba(${i%4===0?'245,224,168':'189,224,225'},${.24+.49*noise(i+71)})`;
    ctx.stroke();
  }
  const landingX=x0-distance;
  const landingY=y0+fall*.9;
  for(let i=0;i<33;i++){
    const u=fract(time*1.03+i*.382);
    const angle=noise(i+50)*Math.PI*2;
    const size=6+noise(i+41)*44;
    const x=landingX+Math.cos(angle)*size*u;
    const y=landingY+Math.sin(angle)*size*u*.21-u*(1-u)*47;
    ctx.fillStyle=`rgba(204,228,218,${(1-u)*.58})`;
    ctx.fillRect(x,y,1+noise(i)*2,1+noise(i+5));
  }
  for(let i=0;i<4;i++){
    const u=fract(time*.52+i*.25);
    ctx.beginPath();
    ctx.ellipse(landingX,landingY,4+u*67,1+u*12,0,0,2*Math.PI);
    ctx.strokeStyle=`rgba(212,229,213,${(1-u)*.43})`;
    ctx.lineWidth=1;
    ctx.stroke();
  }
}

export function createStoryMotion(preference) {
  const stackedStory = matchMedia('(max-width: 720px)');
  let root, opening, notice, deskShot, workshop, workshopShot, award, boat, water, pump, waterfront, reflection;
  let frame=0, paused=false, time=0, last=0, dirty=true, pressure=0;
  let showRiver=false, showPump=false, showReflection=false;
  let buttonLabels;

  function syncControl(){
    const button=root?.querySelector('[data-action=motion]');
    if(!button) return;
    button.setAttribute('aria-pressed',String(paused));
    button.querySelector('span').textContent=buttonLabels[paused?1:0];
  }
  function updateScroll(){
    if(!root) return;
    const viewport=innerHeight;
    const start=opening.getBoundingClientRect();
    const progress=clamp(scrollY/320);
    const camera=clamp(-start.top/start.height);
    opening.style.setProperty('--opening-travel',`${camera*125}px`);
    opening.style.setProperty('--opening-scale',1+progress*.13);
    const stacked=stackedStory.matches;
    const noticeBox=(stacked?deskShot:notice).getBoundingClientRect();
    const fileProgress=stacked
      ? clamp((viewport*.92-noticeBox.top)/(viewport*.54))
      : clamp((viewport*.78-noticeBox.top)/(viewport*.77));
    const sheet=segment(fileProgress,.09,.73);
    notice.style.setProperty('--desk-aperture',`${(1-segment(fileProgress,0,.47))*38}%`);
    notice.style.setProperty('--paper-x',`${(1-sheet)*-128}%`);
    notice.style.setProperty('--paper-y',`${(1-sheet)*57}%`);
    notice.style.setProperty('--paper-turn',`${-11-13*(1-sheet)}deg`);
    const publication=segment(fileProgress,.61,.84);
    notice.style.setProperty('--publication-ink',publication);
    notice.style.setProperty('--publication-scale',1+(1-publication)*.45);
    const workBox=(stacked?workshopShot:workshop).getBoundingClientRect();
    const inspection=stacked
      ? clamp((viewport*.93-workBox.top)/(viewport*.57))
      : clamp((viewport*.93-workBox.top)/(viewport*.86));
    const test=segment(inspection,.17,.96);
    workshop.style.setProperty('--shaft-turn',`${test*370}deg`);
    const awardBox=award.getBoundingClientRect();
    const issuance=clamp((viewport*.86-awardBox.top)/(viewport*.78));
    const stamp=segment(issuance,.12,.58);
    award.style.setProperty('--award-offset',`${(1-stamp)*34}px`);
    award.style.setProperty('--stamp-ink',stamp);
    award.style.setProperty('--stamp-offset',`${(1-stamp)*-44}px`);
    award.style.setProperty('--stamp-scale',1+(1-stamp)*.72);
    pressure=segment(issuance,.47,.9);
    const riverBox=stacked?water.getBoundingClientRect():start;
    const pumpBox=stacked?pump.getBoundingClientRect():awardBox;
    showRiver=riverBox.bottom>0 && riverBox.top<viewport;
    showPump=pumpBox.bottom>0 && pumpBox.top<viewport;
    const ending=waterfront.getBoundingClientRect();
    showReflection=ending.bottom>0 && ending.top<viewport;
  }
  function tick(now){
    frame=0;
    if(!root) return;
    if(dirty){ updateScroll(); dirty=false; }
    if(preference.matches){
      if(showPump) drawPump(pump,1.4,1);
      last=0;
      return;
    }
    const motionVisible=showRiver||showPump||showReflection;
    if (!paused && motionVisible) time+=last?Math.min((now-last)/1000,.05):0;
    last=now;
    if(showRiver){
      const path=fract(time/16+.33);
      const x=.28+path*.8;
      const y=(opening.clientWidth<=600?.69:.67)+Math.sin(time*1.5)*.0028;
      const opacity=clamp(path*7)*clamp((1-path)*8);
      boat.style.setProperty('--boat-x',`${x*100}%`);
      boat.style.setProperty('--boat-y',`${y*water.clientHeight}px`);
      boat.style.setProperty('--boat-opacity',opacity);
      boat.style.setProperty('--boat-bank',`${Math.sin(time*1.5)*1.25}deg`);
      drawRiver(water,time,x,y,opacity);
    }
    if(showPump) drawPump(pump,time,pressure);
    if(showReflection) drawRiver(reflection,time,0,0,0);
    if(!paused && motionVisible) schedule();
    else last=0;
  }
  function schedule(){
    if(root && !frame && !document.hidden) frame=requestAnimationFrame(tick);
  }
  function invalidate(){
    dirty=true;
    schedule();
  }
  addEventListener('scroll',invalidate,{passive:true});
  addEventListener('resize',invalidate);
  preference.addEventListener('change',invalidate);
  document.addEventListener('visibilitychange',()=>{last=0;invalidate();});
  return {
    refresh(labels){
      root=document.querySelector('.public-story');
      if(!root) return;
      buttonLabels=labels;
      opening=root.querySelector('.opening');
      notice=root.querySelector('.story-notice');
      deskShot=notice.querySelector('.desk-shot');
      workshop=root.querySelector('.story-supplier');
      workshopShot=workshop.querySelector('.workshop-shot');
      award=root.querySelector('.story-award');
      boat=root.querySelector('.cargo-boat');
      water=root.querySelector('[data-atmosphere=river]');
      pump=root.querySelector('[data-atmosphere=pump]');
      waterfront=root.querySelector('.handoff-waterfront');
      reflection=waterfront.querySelector('canvas');
      syncControl();
      invalidate();
    },
    toggle(){
      paused=!paused;
      last=0;
      syncControl();
      invalidate();
    },
  };
}


document.querySelectorAll('.parade').forEach(async row=>{
  const SMOOTH=.12,FILL=.94;
  const ds=row.dataset,sec=row.closest('.page-section');if(!sec)return;
  const num=(v,d)=>{const n=parseFloat(v);return isNaN(n)?d:n};
  const list=v=>(v||'').split(',').map(s=>s.trim()).filter(Boolean);
  const clamp=(v,a=0,b=1)=>Math.min(Math.max(v,a),b);
  const mob=()=>innerWidth<640;
  let items=[];
  try{items=(await (await fetch(ds.collection+'?format=json')).json()).items||[]}catch(e){return}
  if((ds.order||'oldest')==='oldest')items.reverse();
  items=items.slice(0,num(ds.max,12));
  if(!items.length)return;
  const bg=list(ds.cardColors),tx=list(ds.cardTextColors);
  const link=(ds.link||'off')==='on',imgs=(ds.images||'off')==='on';

  /* big word behind */
  const src=row.querySelector('h1,h2,h3');
  const headline=(ds.headline||(src?src.textContent:'')).trim();
  row.innerHTML='';
  sec.classList.add('pd-on');
  if(headline){
    const w=document.createElement('p');w.className='pd-word';w.setAttribute('aria-hidden','true');
    const s=document.createElement('span');s.textContent=headline;w.append(s);
    if(ds.headlineColor)w.style.setProperty('--pd-word-color',ds.headlineColor);
    if((ds.headlinePosition||'middle')==='top'){w.classList.add('pd-top');if(ds.headlineOffset)w.style.setProperty('--pd-word-top',ds.headlineOffset);if(ds.headlineOffsetMobile)w.style.setProperty('--pd-word-top-m',ds.headlineOffsetMobile)}
    if(ds.fontWeight)w.style.setProperty('--pd-word-weight',ds.fontWeight);
    const fit=()=>{const size=ds.headlineSize;if(size&&size!=='fill'){w.style.setProperty('font-size',size,'important');return}
      const W=sec.clientWidth;if(!W)return;w.style.setProperty('font-size','100px','important');const tw=s.getBoundingClientRect().width;if(tw)w.style.setProperty('font-size',(100*W*FILL/tw).toFixed(1)+'px','important')};
    const fname=(ds.fontName||'').trim().replace(/["']/g,''),furl=(ds.fontUrl||'').trim().replace(/\/+$/,'');
    if(fname){
      w.style.setProperty('--pd-word-font','"'+fname+'", var(--heading-font-font-family, sans-serif)');
      if(furl&&window.FontFace)new FontFace(fname,'url("'+furl+'")').load().then(f=>{document.fonts.add(f);fit()}).catch(()=>{});
      else{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+fname.replace(/ /g,'+')+'&display=swap';document.head.append(l)}
    }
    sec.append(w);fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit);
  }

  /* cards on a track */
  const layer=document.createElement('div');layer.className='pd-layer';
  const track=document.createElement('div');track.className='pd-track';layer.append(track);
  if((ds.glow||'off')==='on'){
    layer.classList.add('pd-glow');
    if(ds.glowColor)layer.style.setProperty('--glow-color',ds.glowColor);
    if(ds.glowSize)layer.style.setProperty('--glow-size',num(ds.glowSize,25)+'px');
    if(ds.glowStrength)layer.style.setProperty('--glow-strength',Math.min(num(ds.glowStrength,1),1));
  }
  if(ds.dotColor)layer.style.setProperty('--pd-dot',ds.dotColor);
  [['titleSize','--pd-ts'],['textSize','--pd-xs'],['titleSizeMobile','--pd-ts-m'],['textSizeMobile','--pd-xs-m']].forEach(([k,v])=>{if(ds[k])layer.style.setProperty(v,ds[k])});
  if(ds.markerSize)layer.style.setProperty('--pd-ms',parseFloat(ds.markerSize)+'px');
  const star=(ds.marker||'star')!=='dot';
  if(ds.lineColor)layer.style.setProperty('--pd-line',ds.lineColor);
  const lineOn=(ds.line||'on')!=='off';
  const line=document.createElement('div');line.className='pd-line';if(lineOn)track.append(line);
  const cards=items.map((it,i)=>{
    const c=document.createElement(link?'a':'article');c.className='pd-card';
    if(link)c.href=it.sourceUrl||it.fullUrl||'#';
    if(bg.length)c.style.setProperty('--pd-bg',bg[i%bg.length]);
    if(tx.length)c.style.setProperty('--pd-text',tx[i%tx.length]);
    const label=(ds.labels||'on')!=='off'&&it.tags&&it.tags[0]?`<small>${it.tags[0]}</small>`:'';
    const pic=imgs&&it.assetUrl?`<img src="${/\.(gif|webp)($|\?)/i.test(it.assetUrl)?it.assetUrl:it.assetUrl+'?format=750w'}" alt="">`:'';
    c.innerHTML=`${pic}${label}<h3>${it.title||''}</h3><div class="pd-txt">${it.excerpt||''}</div>`;
    if((ds.titleCase||'upper')==='upper')c.querySelector('h3').style.textTransform='uppercase';
    track.append(c);
    const d=document.createElement('div');d.className=star?'pd-star':'pd-dot';
    if(star)d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/></svg>';
    if(lineOn)track.append(d);
    return{c,d,it};
  });
  sec.append(layer);

  let W=0,rowW=0,len=1,endX=0,lastCX=0,lastCY=0,cur=0,tgt=0,raf=null;
  const layout=()=>{
    W=sec.clientWidth;const H=sec.clientHeight;
    const cw=W*(mob()?num(ds.cardWidthMobile,80):num(ds.cardWidth,26))/100,gap=cw*num(ds.gap,.2);
    const y=H*(mob()?num(ds.yMobile,num(ds.y,52)):num(ds.y,52))/100;
    let maxH=0;
    cards.forEach((o,i)=>{const x=i*(cw+gap);o.c.style.width=cw+'px';o.c.style.height='auto';o.c.style.left=x+'px';o.d.style.left=(x+cw/2)+'px';maxH=Math.max(maxH,o.c.offsetHeight)});
    cards.forEach(o=>o.c.style.height=maxH+'px');
    cards.forEach(o=>o.c.style.top=(y+maxH/2)+'px');
    rowW=cards.length*(cw+gap)-gap;
    const lineY=y+maxH/2+(mob()?20:28);
    line.style.left=(-W)+'px';line.style.width=(rowW+2*W)+'px';line.style.top=lineY+'px';
    cards.forEach(o=>o.d.style.top=lineY+'px');
    const stop=(ds.stop||'last');
    lastCX=(cards.length-1)*(cw+gap)+cw/2;lastCY=y;
    endX=stop==='off'?-rowW:(stop==='row'&&rowW<=W*.98?(W-rowW)/2:W/2-lastCX);
    len=(W-endX)/W*.85/num(ds.speed,1);
  };
  const introBlock=ds.introBlock?document.querySelector(ds.introBlock.trim()):null;
  if(introBlock)introBlock.style.transition='opacity .15s linear';
  const explodeOn=(ds.explode||'last')!=='off'&&cards.length>0;
  let fired=false;
  const boom=()=>{
    const last=cards[cards.length-1],u=last.it.assetUrl;
    const cx=lastCX,cy=lastCY;
    const n=Math.min(parseInt(ds.explodeCount,10)||14,40),bs=parseFloat(ds.explodeSize)||(mob()?80:110);
    const hold=(parseFloat(ds.explodeTime)||3.2)*1000;
    layer.style.setProperty('--pd-bs',bs+'px');
    for(let i=0;i<n;i++){
      const b=document.createElement(u?'img':'div');b.className='pd-boom';
      if(u){b.src=/\.(gif|webp)($|\?)/i.test(u)?u:u+'?format=500w';b.alt=''}
      else b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"/></svg>';
      track.append(b);
      const a=(i/n)*Math.PI*2+Math.random()*.5,dist=(Math.min(W,innerHeight)*.3)+Math.random()*Math.min(W,innerHeight)*.22;
      const dx=Math.cos(a)*dist*1.3,dy=Math.sin(a)*dist,rot=(Math.random()-.5)*300,sc=.7+Math.random()*.6;
      const T=(x,y,sc,r)=>'translate('+(x-bs/2).toFixed(1)+'px,'+(y-bs/2).toFixed(1)+'px) scale('+sc+') rotate('+r+'deg)';
      const delay=Math.random()*180;
      if(b.animate){
        const an=b.animate([
          {transform:T(cx,cy,.3,0),opacity:1,easing:'cubic-bezier(.2,1.6,.4,1)'},
          {transform:T(cx+dx,cy+dy,sc,rot),opacity:1,offset:.22,easing:'ease-in-out'},
          {transform:T(cx+dx*1.04,cy+dy*1.04+12,sc,rot*1.05),opacity:1,offset:.78},
          {transform:T(cx+dx*1.08,cy+dy*1.08+50,sc*.9,rot*1.1),opacity:0}
        ],{duration:hold+Math.random()*600,delay,fill:'forwards'});
        an.onfinish=()=>b.remove();
      }else setTimeout(()=>b.remove(),hold);
    }
  };
  const paint=()=>{
    const p=clamp(cur/len);track.style.transform='translateX('+(W+(endX-W)*p).toFixed(1)+'px)';
    if(introBlock&&mob()&&(ds.introFadeMobile||'off')==='off'){introBlock.style.opacity='';introBlock.style.transform=''}
    else if(introBlock){
      const ir=introBlock.getBoundingClientRect(),fr=cards[0].c.getBoundingClientRect();
      const o=clamp((fr.left-ir.right)/160);
      introBlock.style.opacity=o.toFixed(3);
      introBlock.style.transform='translateX('+(-(1-o)*30).toFixed(1)+'px)';
    }
    if(!explodeOn)return;
    if(!fired&&p>=.97){fired=true;boom()}
    if(fired&&p<.85)fired=false;
  };
  const scene=document.createElement('div');scene.className='pd-scene';
  const hb=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-bottom'))||0;
  const sz=()=>{if(scene.isConnected)scene.style.height=(sec.getBoundingClientRect().height+innerHeight*(len+num(ds.hold,1)))+'px'};
  const tick=()=>{cur+=(tgt-cur)*SMOOTH;if(Math.abs(tgt-cur)<.001)cur=tgt;paint();raf=cur!==tgt?requestAnimationFrame(tick):null};
  const update=()=>{if(!scene.isConnected)return;tgt=clamp((hb()-scene.getBoundingClientRect().top)/innerHeight,0,len);if(!raf)raf=requestAnimationFrame(tick)};
  const check=()=>{
    const edit=document.body.classList.contains('sqs-edit-mode-active');
    if(edit&&scene.isConnected){scene.replaceWith(sec);if(introBlock){introBlock.style.opacity='';introBlock.style.transform=''}}
    if(!edit&&!scene.isConnected){sec.before(scene);scene.append(sec);layout();sz();update()}
  };
  new MutationObserver(check).observe(document.body,{attributes:true,attributeFilter:['class']});
  layout();check();paint();
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',()=>{layout();sz();update();paint()});
  addEventListener('load',()=>{layout();sz();update()});
  if(document.fonts)document.fonts.ready.then(()=>{layout();paint()});
});

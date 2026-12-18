'use strict';
const doc=document.documentElement, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const hero=$('.hero'), pan=$('.pan'), rail=$('.rail'), nav=$('#nav'), menu=$('#menu'), motion=$('#motion');
const cards=$$('.film'), vids=$$('.film video'), tabs=$$('[data-slide]'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
let gun=0,paused=reduced.matches,selected=0;
function showMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
nav.onclick=()=>showMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))showMenu(false)});
function soundOff(){const a=$('#sfx');a.pause();a.currentTime=0;$('.listen').classList.remove('playing')}
function silence(except){for(const v of $$('video:not(#aura),audio'))if(v!==except)v.pause()}
for(const v of $$('video:not(#aura),audio'))v.addEventListener('play',()=>silence(v));
const shots = [
 ['lobby-livre','CientistaComemora','Acampamento','Base camp','Sente no banco e marque que está pronto para jogar com a equipe.','Take a seat and ready up with your squad.'],
 ['escolha','Medalha','Personagens','Characters','Compare as vantagens do Cientista e do Militar antes de sair da base.','Compare the Scientist and the Soldier before you head out.'],
 ['arsenal','SeloRadiacao','Arsenal','Arsenal','Confira a raridade das armas e veja o Estalinho de perto.','Check weapon rarities and get a closer look at the Popper.'],
 ['exibir','Toque-Swap','Exibir arma','Weapon display','Escolha qual arma levar à mostra nas costas.','Pick the weapon to show off on your back.'],
 ['hud','Toque-Aim','Partida no PC','PC gameplay','A horda encostou. É hora de usar a faca na Estação de Bombeamento 7.','The horde closed in. Time to grab your knife at Pump Station 7.'],
 ['hud-cel','Toque-View','Partida no celular','Mobile gameplay','Mova o personagem com o polegar esquerdo e ataque com o direito.','Move with your left thumb and attack with your right.'],
 ['farol','FrascoPontos','Caixa Misteriosa','Mystery Box','Qual arma vai sair? Veja a caixa revelar o Farol.','What’s in the box? Watch it reveal the Beacon.']
];
const pickups={
 perk:[
  ['ToughHide','Couro Grosso','Thick Hide','Aguente mais um golpe com vida extra.','Survive another hit with extra health.'],
  ['QuickHands','Mão Leve','Quick Hands','Recarregue na metade do tempo.','Reload in half the time.'],
  ['SteadyPulse','Pulso Firme','Steady Pulse','Reanime um aliado mais rápido. Sozinho, levante sem ajuda.','Revive a teammate faster. Playing solo? Get back up on your own.'],
  ['HeavyHand','Mão Pesada','Heavy Hand','Cause mais dano com cada bala.','Make every bullet hit harder.'],
  ['SwiftFeet','Pé de Vento','Swift Feet','Ande e corra mais rápido para escapar da horda.','Walk and sprint faster to outrun the horde.']
 ],
 bonus:[
  ['FullAmmo','Munição Cheia','Full Ammo','Reponha a munição da equipe.','Restock the squad’s ammo.'],
  ['DoublePoints','Pontos em Dobro','Double Points','Aproveite o bônus para juntar pontos em dobro.','Earn twice the points while the bonus lasts.'],
  ['InstaKill','Abate Instantâneo','Instant Kill','Derrube os zumbis comuns com um só golpe.','Drop regular zombies in one hit.'],
  ['Rebuild','Barricadas Refeitas','Barricades Rebuilt','Recupere as tábuas das janelas de uma só vez.','Board up every window at once.'],
  ['Blast','Estrondo','Thunderclap','Limpe a sala com uma explosão.','Clear the room with a blast.']
 ]
};
const pick=(a,b)=>doc.lang==='en'?b:a;
const pad=n=>String(n).padStart(2,'0');
const animateIn=el=>{if(!paused)el.animate([{opacity:.35,translate:'9px 0'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'})};
function action(label,source,fn){
 const b=document.createElement('button'),icon=new Image();
 b.type='button';b.title=label;b.setAttribute('aria-label',label);
 icon.alt='';icon.loading='lazy';icon.src=source;b.append(icon);b.onclick=fn;return b;
}
function swipable(el,slide){
 let start=null;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start||!e.changedTouches[0])return;
  const d=e.changedTouches[0].clientX-start.clientX,v=e.changedTouches[0].clientY-start.clientY;start=null;
  if(Math.abs(d)>45&&Math.abs(d)>Math.abs(v)*1.3)slide(d<0?1:-1);
 },{passive:true});
 el.addEventListener('touchcancel',()=>start=null);
}
let screenNo=0, type='perk', token=0;
const scene=$('#scene'),clip=$('#boxclip'),still=$('#still'),stops=$('#screenMenu'),detail=$('#detail'),zoom=$('#zoom');
function chooseScreen(n,change=true){
 screenNo=(n+shots.length)%shots.length;
 const [key,,pt,en,desc,description]=shots[screenNo],film=key==='farol';
 const btn=stops.children[screenNo];
 Array.from(stops.children).forEach(i=>i.setAttribute('aria-pressed',String(i===btn)));
 if(change&&stops.scrollWidth>stops.clientWidth)stops.scrollTo({left:btn.offsetLeft-(stops.clientWidth-btn.offsetWidth)*.5,behavior:paused?'instant':'smooth'});
 $('#screenCount').textContent=pad(1+screenNo)+' / '+pad(shots.length);
 if(!film){clip.pause();still.src='media/game/'+key+'.webp';still.alt=pick(pt,en)}
 still.hidden=film;$('.expand').hidden=film;clip.hidden=!film;
 $('.caption').textContent=pick(desc,description);
 if(change){animateIn(film?clip:still);if(film&&!paused){clip.currentTime=0;clip.play().catch(()=>{})}}
}
function makeScreens(){
 stops.replaceChildren();
 shots.forEach(([,icon,pt,en],i)=>{
  const label=pick(pt,en),b=action(label,'media/game/'+icon+'.webp',()=>chooseScreen(i));
  const name=document.createElement('span');name.textContent=label;b.append(name);stops.append(b);
 });
 chooseScreen(screenNo,false);
}
function toggleZoom(){
 if(zoom.open){zoom.close();return}
 detail.src=still.src;detail.alt=still.alt;zoom.showModal()
}
$('.exitZoom').onclick=$('.expand').onclick=still.onclick=toggleZoom;
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
$$('[data-pic]').forEach(b=>b.onclick=()=>chooseScreen(screenNo+Number(b.dataset.pic)));
swipable(scene,d=>chooseScreen(screenNo+d));
$('.tour').onkeydown=e=>{if(e.target.tagName==='VIDEO')return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();chooseScreen(screenNo+(e.key==='ArrowRight'?1:-1));stops.children[screenNo].focus({preventScroll:true})}};
function effect(i,change=true){
 token=i;
 const [,pt,en,d,desc]=pickups[type][token];
 $('.effect h3').textContent=pick(pt,en);$('.effect p').textContent=pick(d,desc);
 $$('.tokens button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 if(change)animateIn($('.effect'))
}
function makeTokens(){
 $$('[data-loot]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.loot===type)));
 $('.tokens').replaceChildren(...pickups[type].map(([key,pt,en],i)=>action(pick(pt,en),'media/game/'+type+'-'+key+'.webp',()=>effect(i))));
 effect(token,false)
}
$$('[data-loot]').forEach(b=>b.onclick=()=>{type=b.dataset.loot;token=0;makeTokens();animateIn($('.tokens'))});
const collections={
 "fresh": [
  ["DoubleShotgun", "Trabuco", "Trabuco", "Escopeta de dois canos", "Double-barrel shotgun"],
  ["MachinePistol", "Mutuca", "Mutuca", "Pistola automática", "Machine pistol"],
  ["Minigun", "Redemoinho", "Redemoinho", "Metralhadora giratória", "Rotary gun"],
  ["BurstRifle", "Araponga", "Araponga", "Fuzil de rajada", "Burst rifle"],
  ["Crossbow", "Taquara", "Taquara", "Besta de repetição", "Repeating crossbow"],
  ["GrenadeLauncher", "Pipoco", "Pipoco", "Lança-granadas", "Grenade launcher"],
  ["Flamethrower", "Maçarico", "Maçarico", "Lança-chamas", "Flamethrower"]
 ],
 "special": [
  ["WyrmRifle", "Serpe de Ferro", "Iron Wyrm", "Fuzil de dragão mecânico", "Mechanical dragon rifle"],
  ["DragonShotgun", "Boca de Dragão", "Dragon’s Maw", "Escopeta de bomba", "Pump-action shotgun"],
  ["CrystalRifle", "Carcará de Cristal", "Crystal Caracara", "Fuzil de cristal", "Crystal rifle"],
  ["PixelSmg", "Vespa 8-Bit", "8-Bit Wasp", "Submetralhadora de blocos", "Blocky SMG"],
  ["ToyPistol", "Estalinho", "Popper", "Pistola de brinquedo", "Toy pistol"],
  ["FangRevolver", "Presa", "Fang", "Revólver com cabo de marfim", "Ivory-grip revolver"],
  ["MarbleRifle", "Relicário", "Reliquary", "Fuzil de mármore e ouro", "Marble and gold rifle"]
 ],
 "energy": [
  ["Beam", "Farol", "Beacon", "Feixe de energia", "Energy beam"],
  ["Ring", "Órbita", "Orbit", "Anel de energia", "Energy ring"],
  ["Wave", "Marola", "Ripple", "Onda de pressão", "Pressure wave"]
 ],
 "melee": [
  ["Chainsaw", "Motosserra", "Chainsaw", "Corte contínuo", "Continuous saw"],
  ["Katana", "Catana", "Katana", "Três cortes em sequência", "Three-hit combo"],
  ["Axe", "Machado", "Axe", "Golpe pesado", "Heavy strike"],
  ["Sword", "Espada", "Sword", "Dois cortes largos", "Two wide swings"],
  ["Knife", "Faca", "Knife", "Golpe duplo", "Double stab"]
 ],
 "divine": [
  ["Harpy", "Harpia", "Harpy", "Carcará", "Caracara"],
  ["Scarab", "Escaravelho", "Scarab", "Vespa", "Wasp"],
  ["Forge", "Fornalha", "Forge", "Porteira", "Gatekeeper"]
 ],
 "skins": [
  ["Rift", "Lava rachada", "Cracked lava", "Estampa no Carcará", "Caracara skin"],
  ["Storm", "Tempestade", "Storm", "Estampa no Carcará", "Caracara skin"],
  ["Glass", "Vitral quebrado", "Broken stained glass", "Estampa no Carcará", "Caracara skin"],
  ["Shell", "Casco de besouro", "Beetle shell", "Estampa no Carcará", "Caracara skin"],
  ["Heirloom", "Relíquia", "Heirloom", "Estampa no Carcará", "Caracara skin"],
  ["Patch", "Fita e remendo", "Tape and patches", "Estampa no Carcará", "Caracara skin"],
  ["Abyss", "Abismo", "Abyss", "Estampa no Carcará", "Caracara skin"],
  ["Oxide", "Ferrugem viva", "Living rust", "Estampa no Carcará", "Caracara skin"]
 ],
 "effects": [
  ["Seraph", "Serafim", "Seraph", "Divina", "Divine"],
  ["Dragonfire", "Fogo de Dragão", "Dragonfire", "Lendária", "Legendary"],
  ["Royal", "Realeza", "Royal", "Mítica", "Mythic"],
  ["Frostbite", "Geada", "Frostbite", "Rara", "Rare"],
  ["Ember", "Brasa", "Ember", "Rara", "Rare"],
  ["Voltage", "Voltagem", "Voltage", "Épica", "Epic"],
  ["Toxin", "Toxina", "Toxin", "Épica", "Epic"],
  ["Voidborn", "Filho do Vazio", "Voidborn", "Mítica", "Mythic"],
  ["Starlight", "Luz Estelar", "Starlight", "Lendária", "Legendary"]
 ]
};
const groupNames=[["fresh","Novas","New"],["special","Especiais","Special"],["energy","Energia","Energy"],["melee","Brancas","Melee"],["divine","Divinas","Divine"],["skins","Estampas","Skins"],["effects","Auras","Auras"]];
let group='fresh';
const aura=$('#aura'),art=$('.bench-art');
function paintGroups(){
 const menu=$('#groups');
 if(!menu.children.length)groupNames.forEach(([key])=>{
  const b=document.createElement('button');b.type='button';b.onclick=()=>{if(key!==group){group=key;gun=0;soundOff();paintGroups();rack(0)}};menu.append(b)
 });
 groupNames.forEach(([key,pt,en],i)=>{menu.children[i].textContent=pick(pt,en);menu.children[i].setAttribute('aria-pressed',String(key===group))});
 const icon=(group==='effects'||group==='skins')?'-icon':'';
 $('.rack').replaceChildren(...collections[group].map(([k,name,en],i)=>action(pick(name,en),'media/arsenal/'+k+icon+'.webp',()=>rack(i))));
 $('.bench').dataset.group=group;
}
let isVisible=false;
function playAura(){
 if(!isVisible||paused||document.hidden||group!=='effects'){aura.pause();return}
 aura.play().catch(()=>{})
}
new IntersectionObserver(([entry])=>{isVisible=entry.isIntersecting;playAura()}).observe(art);
document.addEventListener('visibilitychange',playAura);
function rack(i,swing=true){
 const items=collections[group];
 gun=(i+items.length)%items.length;
 const [key,title,en,kind,english]=items[gun], img=$('#weapon'),fx=group==='effects',src='media/arsenal/'+key;
 if(swing)soundOff();
 if(fx){
  const v=src+'.mp4';
  if(aura.getAttribute('src')!==v){aura.poster=src+'.webp';aura.src=v}
  aura.setAttribute('aria-label',pick(title,en))
 }else{img.src=src+'.webp';img.alt=pick(title,en)}
 img.hidden=fx;aura.hidden=!fx;
 playAura();
 $('#weaponname').textContent=pick(title,en);$('#weapontype').textContent=pick(kind,english);
 $('.stamp').textContent=pad(gun+1);
 $$('.rack button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===gun)));
 const hear=group==='fresh'||group==='melee';
 $('.listen').hidden=!hear;
 $('.listen span').textContent=group==='fresh'?pick('Ouvir disparo','Hear it fire'):pick('Ouvir arma','Play sound');
 const desc={
  fresh:['Em desenvolvimento','In development'],
  special:['Armas especiais','Special weapons'],
  melee:['Combate corpo a corpo','Close combat'],
  energy:['Armas de energia','Energy weapons'],
  divine:['Prévias de skins em 3D','3D skin previews'],
  skins:['Prévias de estampas','Skin previews'],
  effects:['Prévias no Cientista','Scientist previews']
 };
 $('#workinfo').textContent=pad(gun+1)+' / '+pad(items.length)+'   ·   '+pick(...desc[group]);
 if(swing&&!paused)(fx?aura:img).animate([{opacity:.1,translate:'9% 9px',rotate:'5deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:390,easing:'cubic-bezier(.2,.9,.3,1)'});
}
$$('[data-cycle]').forEach(b=>b.onclick=()=>rack(gun+Number(b.dataset.cycle)));
swipable(art,d=>rack(gun+d));
$('.listen').onclick=()=>{const a=$('#sfx');soundOff();a.src='media/arsenal/'+collections[group][gun][0]+'.mp3';a.volume=.44;
 a.play().then(()=>$('.listen').classList.add('playing')).catch(()=>{})};
$('#sfx').onended=$('#sfx').onpause=()=>$('.listen').classList.remove('playing');
function setSlide(i){
 selected=i;cards.forEach((card,j)=>{card.classList.toggle('active',i===j);tabs[j].setAttribute('aria-pressed',String(i===j));if(j!==i){vids[j].pause();card.querySelector('.cover').hidden=false}});
 $('[data-jump="-1"]').disabled=i===0;$('[data-jump="1"]').disabled=i===1;
}
function move(i,instant=false){const x=Math.max(0,Math.min(1,i));setSlide(x);rail.scrollTo({left:x*(rail.scrollWidth-rail.clientWidth),behavior:instant||paused?'instant':'smooth'})}
let settle;
rail.addEventListener('scroll',()=>{let f=Math.min(1,Math.max(0,rail.scrollLeft/Math.max(rail.scrollWidth-rail.clientWidth,1)));
 $('.scrub').style.setProperty('--pos',f*100+'%');clearTimeout(settle);settle=setTimeout(()=>setSlide(Number(f>.5)),115)},{passive:true});
rail.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?0:1)}});
tabs.forEach((b,i)=>b.onclick=()=>move(i));
$$('[data-jump]').forEach(b=>b.onclick=()=>move(selected+Number(b.dataset.jump)));
function play(i,focus=false){
 move(i,true);soundOff();const v=vids[i],poster=cards[i].querySelector('.cover');
 if(focus)cards[i].querySelector('.projection').scrollIntoView({behavior:paused?'instant':'smooth',block:'center',inline:'nearest'});
 poster.hidden=true;silence(v);v.play().catch(e=>{if(e.name!=='AbortError')poster.hidden=false});
}
vids.forEach((v,i)=>{const poster=cards[i].querySelector('.cover');poster.onclick=()=>play(i);v.onended=()=>{poster.hidden=false};v.addEventListener('play',()=>{poster.hidden=true})});
$('#watch').onclick=()=>play(0,true);
$('#introJump').onclick=e=>{e.preventDefault();const short=matchMedia('(orientation:landscape) and (max-height:560px)').matches;
 move(1,short);
 const target=short?cards[1].querySelector('.projection'):$('#game');
 target.scrollIntoView({behavior:paused?'instant':'smooth',block:short?'center':'start',inline:'nearest'})};
function language(lang){
 doc.lang=lang;showMenu(false);
 if(location.protocol!=='file:'){let u=new URL(location.href);u.searchParams.set('lang',lang==='en'?'en':'pt');history.replaceState(null,'',u)}
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 const v=vids[0],src='media/launch-'+(lang==='en'?'en':'pt')+'.mp4';
 if(v.getAttribute('src')!==src){
  const at=v.currentTime,playing=!v.paused;v.src=src;
  if(at>0&&at<59.9)v.addEventListener('loadedmetadata',()=>{v.currentTime=at},{once:true});
  if(playing)v.play().catch(()=>{});else $('#preview').hidden=false
 }
 makeScreens();makeTokens();paintGroups();rack(gun,false);
}
$$('[data-lang]').forEach(b=>b.onclick=()=>language(b.dataset.lang));
const qp=new URLSearchParams(location.search).get('lang');
language(qp==='pt'||(!qp&&navigator.language.toLowerCase().startsWith('pt'))?'pt-BR':'en');
const track=document.createElement('track');track.label='English';track.kind='captions';track.srclang='en';track.src=location.protocol==='file:'?URL.createObjectURL(new Blob(["WEBVTT\n\n00:00:00.100 --> 00:00:02.720\n[Chalk scratches across the board.]\n\n00:00:02.840 --> 00:00:04.860\n[A low growl builds.]\n\n00:00:05.020 --> 00:00:07.120\n[The window shatters. Zombies snarl.]\n\n00:00:07.520 --> 00:00:10.700\n[Footsteps pound down the hall.]\n\n00:00:10.880 --> 00:00:14.600\n[The growls close in.]\n\n00:00:15.000 --> 00:00:16.520\n[Heavy breathing]\n\n00:00:16.660 --> 00:00:18.760\nSyringe label — DAWN\n\n00:00:19.000 --> 00:00:21.980\n[A heartbeat under the music]\n\n00:00:22.100 --> 00:00:24.440\n[High whine, then a burst of laughter]\n\n00:00:24.700 --> 00:00:29.500\n[The music swells over muffled growls.]\n\n00:00:30.000 --> 00:00:33.740\n[Electricity crackles.]\n\n00:00:33.900 --> 00:00:36.100\n[A blast of energy]\n\n00:00:37.100 --> 00:00:40.150\n[The scientist cackles.]\n\n00:00:41.200 --> 00:00:43.800\n[The weapon clicks.]\n\n00:00:45.500 --> 00:00:47.840\n[Manic laughter]\n\n00:00:48.000 --> 00:00:52.520\n[Rapid gunfire and popping sounds]\n"],{type:'text/vtt'})):'media/dose-en.vtt';vids[1].appendChild(track);
setSlide(0);
const dust=$('#dust'), ctx=dust.getContext('2d'), foreground=$$('.layer'), studio=$('#studio');
let mx=0,my=0,tx=0,ty=0,last=0,offsetY=0,hot=true;
if($('#hero-doc'))doc.classList.add('layers');
function resize(){
 const art=$('.heroArt'),w=Math.max(art.clientWidth,art.clientHeight*16/9),h=w*9/16;
 pan.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(art.clientWidth-w)/2+'px;top:'+(art.clientHeight-h)*.46+'px';
 dust.width=hero.clientWidth;dust.height=hero.clientHeight;
 move(selected,true);scrollWork()
}
function scrollWork(){
 const p=Math.max(0,scrollY);offsetY=Math.min(p,hero.clientHeight);
 $('.read').style.transform='scaleX('+p/Math.max(1,doc.scrollHeight-innerHeight)+')';
 studio.style.setProperty('--dy',paused?'0px':Math.min(46,Math.max(-46,(innerHeight*.47-studio.getBoundingClientRect().top)*.072))+'px');
}
hero.onpointermove=e=>{const b=hero.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*2;ty=((e.clientY-b.top)/b.height-.5)*2};
hero.onpointerleave=()=>{tx=ty=0};
const sparks=Array.from({length:58},()=>({x:Math.random(),y:Math.random(),s:Math.random()*1.7+.28,r:Math.random()*7}));
function animate(ms){
 if(!paused&&hot&&!document.hidden&&ms-last>=27){
  last=ms;const t=ms*.001,w=dust.width,h=dust.height,k=Math.min(1,w/1000);
  mx+=.076*(tx-mx);my+=.076*(ty-my);
  pan.style.transform='translate3d('+(-mx*9*k+Math.sin(.38*t)*3)+'px,'+(offsetY*.12-my*5*k)+'px,0) scale('+(1.032+Math.cos(t*.34)*.008)+')';
  foreground.forEach((el,i)=>{let dx=mx*(i+1)*1.48+Math.sin(t*.72+i*2)*(i+1)*.54;
   const dy=my*2+Math.cos(t*.95+i)*1.54-offsetY*.012;
   el.style.transform='translate3d('+dx*k+'px,'+dy+'px,0) scale('+(i===2?1.023:1.013)+')'});
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  for(const p of sparks){
   const x=((p.x+t*.014*p.s)%1)*w+Math.cos(t+p.r)*9+mx*8*p.s;
   const y=((p.y-t*.041*p.s)%1+1)%1*h+offsetY*.32;
   if(x<w*.23||y>h*.97)continue;
   ctx.globalAlpha=.24+.23*Math.cos(t*2+p.r);
   ctx.fillStyle=p.s<1.44?'#ffe98d':'#ff8c34';
   ctx.beginPath();ctx.ellipse(x,y,p.s*k+.5,p.s*2.25,-.85,0,Math.PI*2);ctx.fill()
  }
 }
 requestAnimationFrame(animate)
}
function motionState(){
 playAura();if(paused)clip.pause();doc.classList.toggle('still',paused);motion.setAttribute('aria-pressed',String(paused));motion.querySelector('b').textContent=paused?'▶':'Ⅱ';motion.setAttribute('aria-label',paused?'Resume motion / Retomar movimento':'Pause motion / Pausar movimento');
 if(paused){pan.style.transform='none';foreground.forEach(im=>im.style.transform='none')}
 scrollWork()
}
motion.onclick=()=>{paused=!paused;motionState()};reduced.addEventListener('change',()=>{paused=reduced.matches;motionState()});
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.target===hero){hot=e.isIntersecting}else if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{rootMargin:'60px'});
obs.observe(hero);$$('.rise').forEach(el=>obs.observe(el));doc.classList.add('has-js');
window.addEventListener('resize',resize);window.addEventListener('scroll',scrollWork,{passive:true});resize();motionState();requestAnimationFrame(animate);
// Logo sting waits for the poster and the title face. Slow loads never lock navigation.
const loading = $('#splash');
function openStage() {
 if (!doc.classList.contains('boot')) return;
 const frame = $('.wrap');
 let minDone = false, ready = false, limit, timer, phase;
 frame.inert = true;
 function finish() {
  clearTimeout(window.bootGuard);clearTimeout(limit);clearTimeout(timer);clearTimeout(phase);
  const focusOnSplash=loading.contains(document.activeElement);
  frame.inert = false;
  doc.classList.remove('boot','arrival');
  if(focusOnSplash)$('.brand').focus({preventScroll:true});
  document.removeEventListener('keydown',key);
  window.removeEventListener('scroll',onScroll);
  reduced.removeEventListener('change',finish);
  loading.querySelector('button').onclick=null;
 }
 function key(e){if(['Escape',' ','Enter'].includes(e.key)){e.preventDefault();finish()}}
 function onScroll(){if(scrollY>16)finish()}
 function reveal(){
  if(!minDone||!ready||!doc.classList.contains('boot'))return;
  if(paused||scrollY>16){finish();return}
  frame.inert=false;
  if(loading.contains(document.activeElement))$('.brand').focus({preventScroll:true});
  doc.classList.replace('boot','arrival');
  clearTimeout(limit);
  document.removeEventListener('keydown',key);
  phase=setTimeout(finish,1520);
 }
 loading.querySelector('button').onclick=finish;
 reduced.addEventListener('change',finish);
 window.addEventListener('scroll',onScroll,{passive:true});
 document.addEventListener('keydown',key);
 clearTimeout(window.bootGuard);
 timer=setTimeout(()=>{minDone=true;reveal()},1110);
 limit=setTimeout(finish,3200);
 const mainImage=$('.baseArt');
 Promise.allSettled([mainImage.decode?.(), document.fonts?.load('86px Anton'), loading.querySelector('img').decode?.()]).then(()=>{ready=true;reveal()});
}
openStage();
$('.repeatLogo').onclick=()=>{
 if(paused||reduced.matches)return;
 showMenu(false);silence(null);soundOff();
 if(location.hash){try{history.replaceState(null,'',location.href.split('#')[0]+'#top')}catch{}}
 window.scrollTo({top:0,behavior:'instant'});
 doc.classList.add('boot');openStage()
};
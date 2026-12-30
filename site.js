'use strict';
const doc=document.documentElement, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const hero=$('.hero'), pan=$('.pan'), rail=$('.rail'), nav=$('#nav'), menu=$('#menu'), motion=$('#motion');
const releases=window.StaticRelease||{};
const gameOpen=releases.publicGame===true&&releases.startPlace==='126023582447921';
const now=Date.now();
const holiday=gameOpen&&releases.hollyMall===true&&now>=Date.parse('2026-12-25T00:00:00-03:00')&&now<Date.parse('2027-01-06T00:00:00-03:00');
const programme=gameOpen?['night-shift','dose','one-more-round']:['launch','dose','loop'];
function updateFilm(id,slug,duration,en,pt){
 const card=$('#film'+id), still='media/'+slug+'.webp';
 card.querySelector('video').poster=still;
 card.querySelector('.cover img').src=still;
 card.querySelector('.credits span').textContent=duration;
 card.querySelector('p[data-en]').textContent=en;
 card.querySelector('p[data-pt]').textContent=pt;
}
if(gameOpen){
 updateFilm(0,'night-shift','01:01','Night Shift · Gameplay captured in test sessions. Includes the seasonal Holly Mall map.','Night Shift · Partidas de teste com o mapa sazonal Shopping Azevinho.');
 updateFilm(2,'one-more-round','00:28','Animated short · The Scientist promised to stop. Nobody asked the bat.','Curta animado · O Cientista prometeu parar. Esqueceu de combinar com o morcego.');
}
if(holiday){
 programme.push('sleigh-bells');
 doc.classList.add('holidays');
 $('.switch').append($('#holiday-tab').content.cloneNode(true));
 rail.append($('#holiday-film').content.cloneNode(true));
 rail.setAttribute('aria-label','Night Shift, The Dose, One More Round, Sleigh Bells');
 $('.round-intro .kicker [data-en]').textContent='Five base maps + Holly Mall';
 $('.round-intro .kicker [data-pt]').textContent='Cinco mapas + Shopping Azevinho';
 $('.round-tally b').textContent='05';
}
const cards=$$('.film'), vids=$$('.film video'), tabs=$$('[data-slide]'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
let gun=0,paused=reduced.matches,selected=0;
function showMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
nav.onclick=()=>showMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))showMenu(false)});
function soundOff(){const a=$('#sfx');a.pause();a.currentTime=0;$('.listen').classList.remove('playing')}
function silence(except){for(const v of $$('video:not(#aura):not(.round-screen video),audio'))if(v!==except)v.pause()}
for(const v of $$('video:not(#aura):not(.round-screen video),audio'))v.addEventListener('play',()=>silence(v));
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
 if(film&&!clip.poster)clip.poster=clip.dataset.poster;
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
  fresh:gameOpen?['Armas em destaque','Featured weapons']:['Em desenvolvimento','In development'],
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
 $('[data-jump="-1"]').disabled=i===0;$('[data-jump="1"]').disabled=i===cards.length-1;
}
function targetLeft(i){
 const card=cards[i];
 const left=card.offsetLeft-cards[0].offsetLeft;
 return Math.min(rail.scrollWidth-rail.clientWidth,Math.max(0,i===0?0:i===cards.length-1?rail.scrollWidth:left-(rail.clientWidth-card.offsetWidth)/2+cards[0].offsetLeft-rail.offsetLeft));
}
function nearestFilm(){
 let match=0,dist=Infinity;
 cards.forEach((card,i)=>{const d=Math.abs(rail.scrollLeft-targetLeft(i));if(d<dist){match=i;dist=d}});
 return match;
}
function move(i,instant=false){const x=Math.max(0,Math.min(cards.length-1,i));setSlide(x);rail.scrollTo({left:targetLeft(x),behavior:instant||paused?'instant':'smooth'})}
let settle;
rail.addEventListener('scroll',()=>{let f=Math.min(1,Math.max(0,rail.scrollLeft/Math.max(rail.scrollWidth-rail.clientWidth,1)));
 $('.scrub').style.setProperty('--pos',f*(cards.length-1)*100+'%');clearTimeout(settle);settle=setTimeout(()=>setSlide(nearestFilm()),115)},{passive:true});
rail.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(selected+(e.key==='ArrowLeft'?-1:1))}});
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
// Track files work in a browser and in the offline preview.
if(gameOpen){
 $('#liveLink').href='https://www.roblox.com/games/'+releases.startPlace;
 $('#liveLink').hidden=false;$('.launch').classList.add('live');
 $('.test [data-en]').textContent=holiday?'Holly Mall • Through Jan 5':'On Roblox';
 $('.test [data-pt]').textContent=holiday?'Shopping Azevinho • Até 5 jan':'No Roblox';
}
$('#nextworld').hidden=!releases.minePageReady;
const releaseFile=(file,slug)=>gameOpen&&slug!=='dose'?file+'?edition=dec25':file;
const fileCaptions=window.StaticCaptions||{};
const blobs=new Map();
function tracks(v,slug,l){
 const prev=v.querySelector('track');
 if(prev&&prev.srclang===l)return;
 const on=(gameOpen&&l==='pt')||prev?.track.mode==='showing';
 const path=slug+'-'+l+'.vtt';
 if(prev)prev.remove();
 const track=document.createElement('track');
 track.kind='captions';track.srclang=l;track.label=l==='en'?'English':'Português (BR)';
 if(location.protocol==='file:'&&fileCaptions[path]){
  if(!blobs.has(path))blobs.set(path,URL.createObjectURL(new Blob([fileCaptions[path]],{type:'text/vtt'})));
  track.src=blobs.get(path);
 }else track.src=releaseFile('media/'+path,slug);
 v.appendChild(track);if(on){track.default=true;track.track.mode='showing'}
}
function screenings(lang){
 const l=lang==='en'?'en':'pt';
 programme.forEach((slug,i)=>{
  const v=vids[i],source=releaseFile('media/'+slug+(i===1||gameOpen?'':'-'+l)+'.mp4',slug);
  if(v.getAttribute('src')!==source){
   const at=v.currentTime,playing=!v.paused,position=at>0&&at<v.duration-.05;
   v.src=source;
   if(position)v.addEventListener('loadedmetadata',()=>{if(v.getAttribute('src')===source)v.currentTime=at},{once:true});
   if(playing)v.play().catch(()=>{});else if(!position)cards[i].querySelector('.cover').hidden=false;
  }
  tracks(v,slug,l);
  if(i===1)v.setAttribute('aria-label',pick('A Dose','The Dose'));
 });
 $('#visitMine').setAttribute('href','mine-your-animals-and-duel/'+(location.protocol==='file:'?'index.html':'')+'?lang='+l);
}
// Every loop below comes from the private playtest, with its UI and no sound.
const maps=[
 ['pump',4,'Estação de Bombeamento 7','Pump Station 7','Sem chefe','No boss','Um cano de cada lado. Um colega recarregando. Quem ficou de olho na janela?','Pipes on both sides. Your teammate is reloading. Who’s watching the window?'],
 ['school',8,'Colégio Pinheiral','Pinewood High','O Capitão','The Captain','O sinal tocou. Cruze a fileira de armários e desvie da investida no campo.','The bell rang. Get past the lockers and dodge a charge on the field.'],
 ['hospital',8,'Hospital Vale Sereno','Serene Vale Hospital','A Plantonista','The Night Nurse','Quando o corredor ficar quieto, olhe para o teto. O plantão dela nunca acabou.','When the hall goes quiet, check the ceiling. Her shift never ended.'],
 ['stop',8,'Posto Serra Alta','High Ridge Stop','Bomba e Guincho','Pump and Tow','Um gancho na frente. Uma mangueira às suas costas. Os irmãos ainda estão de plantão.','A hook in front of you. A hose at your back. The brothers are still on the night shift.'],
 ['cinema',8,'Cine Aurora','Aurora Picture House','O Lanterninha','The Usher','O último espectador já foi embora. Agora tem alguém olhando da tela para você.','The last guest left hours ago. Now someone is watching you from the screen.']
];
if(holiday)maps.push(['holly',8,'Shopping Azevinho','Holly Mall','Velho Noel','Old Nick','Procure os presentes no Mercado e na Lanchonete. Na rodada 15, desvie da investida do Noel.','Find the gifts in the market and the diner. Dodge Old Nick’s charge on wave 15.']);
let mapIdx=holiday?maps.length-1:0,visibleMap=false,roundStop=!!navigator.connection?.saveData,override=false;
const mv=$('.round-screen video'),toggle=$('.round-toggle'),picks=$('#round-picks');
const buttons=maps.map((m,i)=>{
 const b=document.createElement('button');b.type='button';b.className='round-pick';
 b.innerHTML='<small aria-hidden="true">0'+(i+1)+'</small><span></span>';picks.appendChild(b);
 b.setAttribute('aria-controls','round-live');b.onclick=()=>selectMap(i);
 b.onkeydown=e=>{
  const n=['ArrowLeft','ArrowUp'].includes(e.key)?-1:(['ArrowRight','ArrowDown'].includes(e.key)?1:0);
  if(!n)return;
  e.preventDefault();const idx=(i+n+maps.length)%maps.length;buttons[idx].focus();selectMap(idx)
 };
 return b
});
function labelMotion(){
 const stop=!mv.paused;
 const label=stop?pick('Pausar','Pause'):pick('Ver cena','Play clip');
 toggle.textContent=(stop?'Ⅱ ':'▶ ')+label;
 toggle.setAttribute('aria-label',label+' • '+buttons[mapIdx].querySelector('span').textContent);
}
function mapMotion(){
 if(!visibleMap||document.hidden||roundStop||(paused&&!override)){mv.pause();labelMotion();return}
 const url='media/round/'+maps[mapIdx][0]+'.mp4';
 if(mv.getAttribute('src')!==url)mv.src=url;
 mv.muted=true;mv.play().catch(labelMotion)
}
function selectMap(idx){
 const [key,num,pt,en,bpt,ben,spt,sen]=maps[idx];
 const changed=idx!==mapIdx;mapIdx=idx;
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===idx));b.querySelector('span').textContent=pick(maps[i][2],maps[i][3])});
 $('#round-people').textContent='1–'+num+pick(' jogadores',' players');
 $('#round-boss').textContent=pick(bpt,ben);$('#round-copy').textContent=pick(spt,sen);
 if(changed||!mv.poster){
  override=false;mv.pause();mv.removeAttribute('src');mv.poster='media/round/'+key+'.webp';mv.load();
  if(changed&&!paused)mv.animate([{opacity:.3,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'});
 }
 labelMotion();mapMotion()
}
toggle.onclick=()=>{roundStop=!mv.paused;override=!roundStop;mapMotion()};
for(const e of ['play','pause','error'])mv.addEventListener(e,labelMotion);
new IntersectionObserver(([e])=>{visibleMap=e.isIntersecting;mapMotion()},{threshold:0.18}).observe(mv);
document.addEventListener('visibilitychange',mapMotion);
function language(lang){
 doc.lang=lang;showMenu(false);
 if(location.protocol!=='file:'){let u=new URL(location.href);u.searchParams.set('lang',lang==='en'?'en':'pt');history.replaceState(null,'',u)}
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 screenings(lang);selectMap(mapIdx);
 makeScreens();makeTokens();paintGroups();rack(gun,false);
}
$$('[data-lang]').forEach(b=>b.onclick=()=>language(b.dataset.lang));
const qp=new URLSearchParams(location.search).get('lang');
language(qp==='pt'||(!qp&&navigator.language.toLowerCase().startsWith('pt'))?'pt-BR':'en');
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
 override=false;mapMotion();
 playAura();if(paused)clip.pause();doc.classList.toggle('still',paused);motion.setAttribute('aria-pressed',String(paused));motion.querySelector('b').textContent=paused?'▶':'Ⅱ';motion.setAttribute('aria-label',paused?'Resume motion / Retomar movimento':'Pause motion / Pausar movimento');
 if(paused){pan.style.transform='none';foreground.forEach(im=>im.style.transform='none')}
 scrollWork()
}
motion.onclick=()=>{paused=!paused;motionState()};reduced.addEventListener('change',()=>{paused=reduced.matches;motionState()});
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.target===hero){hot=e.isIntersecting}else if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{rootMargin:'60px'});
const studioArt=new IntersectionObserver(list=>{if(list.some(e=>e.isIntersecting)){studio.classList.add('near');studioArt.disconnect()}},{rootMargin:'650px'});
studioArt.observe(studio);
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

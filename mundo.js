// Liga esta página ao divisor da página inicial (index.html). Aberta sozinha, só a prateleira de Shorts funciona.
{
const raiz=document.documentElement;
if(parent!==window){
 const figura=document.querySelector('.heroArt,.collection'), fala=(gs,v)=>parent.postMessage({gs,v},'*'), lingua=()=>raiz.lang.startsWith('pt')?'pt':'en';
 addEventListener('message',e=>{
  if(e.source!==parent||!e.data||!e.data.gs)return; const {gs,v}=e.data;
  if(gs==='estado'&&raiz.dataset.mundo!==v){
   const muda=()=>{raiz.dataset.mundo=v;if(v==='meio')scrollTo({top:0,behavior:'instant'})};
   // só onde o topo muda de forma (tela estreita) ou a página volta ao alto
   if(document.startViewTransition&&v!=='fechado'&&(innerWidth<=900||scrollY>0))document.startViewTransition(muda).ready.catch(()=>{});else muda();
   if(v!=='aberto')document.querySelectorAll('video,audio').forEach(m=>m.muted||m.pause());
  }
  if(gs==='linha')raiz.dataset.linha=v;
  if(gs==='x')figura.style.setProperty('--x',v); // só na figura do topo: na raiz, cada quadro recalcularia o site inteiro
  if(gs==='lingua'&&lingua()!==v)document.querySelector(`button[data-lang^="${v}"]`)?.click();
 });
 const abre=()=>raiz.dataset.mundo==='meio'&&fala('abrir');
 addEventListener('wheel',abre,{passive:true});addEventListener('touchmove',abre,{passive:true});
 addEventListener('click',e=>{
  const a=e.target.closest('a,button');
  const pede=a&&(a.matches('a.brand,a.studio')?'meio':a.matches('#otherGame,#visitMine,a[href="#nextworld"]')?'trocar':'');
  if(pede){e.preventDefault();e.stopPropagation();fala(pede);return}
  if(!a||a.target!=='_blank'&&!/roblox\.com/.test(a.href||''))abre();
 },true);
 new MutationObserver(()=>fala('lingua',lingua())).observe(raiz,{attributes:true,attributeFilter:['lang']});
 raiz.dataset.mundo='meio';
 addEventListener('load',()=>fala('pronto'));
}

// Shorts: [arquivo, título em inglês, título em português]
const CURTAS={
 zombies:[
  ['sleigh-bells','I asked for socks. Santa brought a boss fight.','Pedi meias. O Papai Noel trouxe uma luta de chefe.'],
  ['slide','He’s charging at you with the whole goalpost. Slide or dive?','Ele vem com a trave inteira. Desliza ou mergulha?'],
  ['one-more-round','He promised this was the last round.','Ele prometeu que era a última rodada.'],
  ['switch','Out of ammo. Now what?','Acabou a munição. E agora?'],
  ['danca','What zombies do when the last player disconnects','O que os zumbis fazem quando o último jogador sai'],
  ['escolha','Which weapon saves you: 1, 2, 3 or 4?','Qual arma salva você: 1, 2, 3 ou 4?'],
  ['cinema','I booked the whole theater for us.','Reservei o cinema inteiro para nós.'],
  ['sessao','Stay till the end?','Fica até o fim?']],
 mine:[
  ['perfect-deck','I won the duel. He kept my gem.','Ganhei o duelo. Ele ficou com a minha gema.'],
  ['mine-natal','There’s snow on the other side of the portal','Tem neve do outro lado do portal'],
  ['first-spark','I thought the gem was the treasure. Then it blinked.','Achei que o tesouro era a gema. Aí ela piscou.'],
  ['pip-teaser','He finally hatched a giant. Then he took her into the arena.','Enfim nasceu uma gigante. E ele a levou para a arena.'],
  ['first-step','I said “let’s go together.” Pip heard “GO.”','Eu disse “vamos juntos”. O Pip ouviu “VAI”.'],
  ['pip-sneeze','One sneeze. One perfectly good hat.','Um espirro. Um chapéu novinho.'],
  ['pip-hide','We agreed to be brave together. Nobody agreed to go first.','Combinamos de ser corajosos juntos. Ninguém combinou quem ia na frente.'],
  ['pip-rematch','The score was tied until breakfast.','O placar ficou empatado até o café da manhã.']]};
const caixa=document.querySelector('.curtas');
if(caixa){
 const pasta=caixa.dataset.pasta, fila=caixa.querySelector('ul');
 fila.innerHTML=CURTAS[caixa.dataset.jogo].map(([v,en,pt])=>`<li><button type="button" class="curta" data-v="${v}" aria-label="${en} / ${pt}"><img loading="lazy" width="540" height="960" src="${pasta}${v}.webp" alt=""><i aria-hidden="true"></i></button><p data-en>${en}</p><p data-pt>${pt}</p></li>`).join('');
 fila.addEventListener('click',e=>{
  const b=e.target.closest('.curta');if(!b)return;
  document.querySelectorAll('video').forEach(v=>v.muted||v.pause());
  const v=Object.assign(document.createElement('video'),{src:pasta+b.dataset.v+'.mp4',poster:pasta+b.dataset.v+'.webp',controls:true,playsInline:true,autoplay:true});
  b.replaceWith(v);v.focus();v.play().catch(()=>{});
 });
 caixa.querySelectorAll('[data-anda]').forEach(b=>b.onclick=()=>fila.scrollBy({left:b.dataset.anda*fila.clientWidth*.8,behavior:'smooth'}));
}
}

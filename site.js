(function(){
function vis(){return [].find.call(document.querySelectorAll('.pg'),function(p){return p.offsetParent!==null})}
function go(a){var p=vis();if(!p)return false;var t=p.querySelector('[data-a="'+a+'"]');if(!t)return false;window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY,behavior:'smooth'});return true}
function close(){var m=document.querySelector('.menu');if(m)m.classList.remove('open')}
function step(c,d){var im=c.querySelectorAll('img'),i=[].findIndex.call(im,function(x){return x.classList.contains('on')}),n=Math.max(0,Math.min(im.length-1,i+d));im[i].classList.remove('on');im[n].classList.add('on');
  var nx=n+1<im.length?im[n+1]:null;if(nx)nx.loading='eager'}
document.addEventListener('click',function(e){
  var b=e.target.closest('.cprev,.cnext');if(b){step(b.parentNode,b.classList.contains('cnext')?1:-1);return}
  var h=e.target.closest('.hov');document.querySelectorAll('.hov.on').forEach(function(x){if(x!==h)x.classList.remove('on')});if(h){h.classList.toggle('on');return}
  var a=e.target.closest('a');if(a){var href=a.getAttribute('href');if(href==='#top'){e.preventDefault();close();window.scrollTo({top:0,behavior:'smooth'});return}
  if(href&&href.charAt(0)==='#'&&go(href.slice(1))){e.preventDefault();close();history.replaceState(null,'',href);return}close()}
  if(e.target.closest('.burger'))document.querySelector('.menu').classList.add('open');
  if(e.target.closest('.menu .x'))close()});
document.querySelectorAll('.car').forEach(function(c){var sx=null;
  c.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  c.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)step(c,dx<0?1:-1);sx=null});});
document.addEventListener('keydown',function(e){if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;var p=vis();var c=p&&p.querySelector('.car');if(!c)return;var r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;step(c,e.key==='ArrowRight'?1:-1)});
setInterval(function(){document.querySelectorAll('.hero').forEach(function(h){var im=h.querySelectorAll('img'),i=[].findIndex.call(im,function(x){return x.classList.contains('on')});im[i].classList.remove('on');im[(i+1)%im.length].classList.add('on')})},2600);
function place(b,a){var p=b.parentNode;b.style.left=a.style.left;b.style.width=a.style.width;var t=parseFloat(a.style.top),h=parseFloat(a.style.height);b.style.top='calc('+(t+h)+'% + 5px)'}
document.querySelectorAll('.pg').forEach(function(pg){var act=pg.querySelector('.nb.act'),hv=pg.querySelector('.nb.hv');if(!act)return;
  var cur=act.dataset.act?pg.querySelector('[data-nav="'+act.dataset.act+'"]'):null;
  if(cur){place(act,cur);act.classList.add('show');place(hv,cur)}else{hv.classList.add('solo')}
  pg.querySelectorAll('[data-nav]').forEach(function(a){
    a.addEventListener('mouseenter',function(){if(a===cur){hv.classList.remove('show');return}if(!hv.classList.contains('show')&&!cur){hv.style.transition='none';place(hv,a);hv.offsetWidth;hv.style.transition=''}place(hv,a);hv.classList.add('show')});
    a.addEventListener('mouseleave',function(){hv.classList.remove('show');if(cur)place(hv,cur)})})});
window.addEventListener('load',function(){if(location.hash)setTimeout(function(){go(location.hash.slice(1))},60)})
})();

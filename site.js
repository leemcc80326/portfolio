(function(){
function vis(){return [].find.call(document.querySelectorAll('.pg'),function(p){return p.offsetParent!==null})}
function go(a){var p=vis();if(!p)return false;var t=p.querySelector('[data-a="'+a+'"]');if(!t)return false;window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY,behavior:'smooth'});return true}
function close(){var m=document.querySelector('.menu');if(m)m.classList.remove('open')}
document.addEventListener('click',function(e){var a=e.target.closest('a');if(a){var h=a.getAttribute('href');if(h==='#top'){e.preventDefault();close();window.scrollTo({top:0,behavior:'smooth'});return}
if(h&&h.charAt(0)==='#'&&go(h.slice(1))){e.preventDefault();close();history.replaceState(null,'',h);return}close()}
if(e.target.closest('.burger'))document.querySelector('.menu').classList.add('open');
if(e.target.closest('.menu .x'))close()});
window.addEventListener('load',function(){if(location.hash)setTimeout(function(){go(location.hash.slice(1))},60)})
})();

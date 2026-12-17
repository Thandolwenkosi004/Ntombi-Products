var WA='27835028339';
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
document.querySelectorAll('[data-order]').forEach(function(a){
  a.href=wa('Hi, I would like to order the '+a.dataset.order);
  a.target='_blank'; a.rel='noopener';
});
['cwa','fwa'].forEach(function(i){var e=document.getElementById(i);if(e){e.href=wa('Hi, I would like to know more about your products.');e.target='_blank'}});
var mb=document.getElementById('mb'),nv=document.getElementById('nv');
mb.onclick=function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
nv.onclick=function(){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)};
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
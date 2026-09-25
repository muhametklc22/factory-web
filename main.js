
const menu=document.querySelector('.menu'),burger=document.querySelector('.burger');
if(menu&&burger){burger.addEventListener('click',()=>menu.classList.toggle('open'));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
function bindZoom(){document.querySelectorAll('.zoom').forEach(f=>f.addEventListener('click',()=>{const img=f.querySelector('img');if(img){lb.querySelector('img').src=img.src;lb.classList.add('open')}}));}
bindZoom();lb.addEventListener('click',()=>lb.classList.remove('open'));
document.querySelectorAll('.count').forEach(el=>{const t=+el.dataset.to,o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();let s=performance.now();const tick=n=>{const p=Math.min(1,(n-s)/1600);el.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString('tr-TR');if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});o.observe(el)});

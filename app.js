const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function lang(l){document.documentElement.dataset.lang=l;document.documentElement.lang=l;$$('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));try{localStorage.setItem('l',l)}catch(e){}}
let saved='uz';try{saved=localStorage.getItem('l')||'uz'}catch(e){}
lang(saved);$$('.langs button').forEach(b=>b.onclick=()=>lang(b.dataset.l));
function tab(t){$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$$('.tabpane').forEach(p=>p.classList.toggle('on',p.id==='g-'+t))}
$$('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));tab('naq');
$('#burger').onclick=()=>$('nav').classList.toggle('open');$$('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
$$('.sw').forEach(s=>s.onclick=()=>{$('#box img').src=s.querySelector('img').src;$('#box b').textContent=s.dataset.code;$('#box').hidden=false});
$('#box').onclick=e=>{if(e.target.tagName!=='IMG')$('#box').hidden=true};addEventListener('keydown',e=>{if(e.key==='Escape')$('#box').hidden=true});
function calc(){const a=Math.max(0,(+$('#len').value||0)*(+$('#hei').value||0)-(+$('#ope').value||0));$('#num').textContent=Math.ceil(a*1.1/3.43);$('#area').textContent=a.toFixed(1)}
['#len','#hei','#ope'].forEach(i=>$(i).oninput=calc);calc();
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:spromaxplast@gmail.com?subject='+encodeURIComponent('Saytdan buyurtma: '+f.get('n'))+'&body='+encodeURIComponent(f.get('n')+'\n'+f.get('t')+'\n\n'+f.get('m'))};
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.08});$$('.reveal').forEach(el=>o.observe(el))}

// motion
$$('.tabpane').forEach(p=>p.querySelectorAll('.sw').forEach((s,i)=>s.style.setProperty('--n',i)));
setTimeout(()=>$('#intro')&&$('#intro').remove(),3400);
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;$('#bar').style.transform='scaleX('+(m>0?scrollY/m:0)+')';if(scrollY<innerHeight)$('.hero .bg').style.setProperty('--py',Math.min(40,scrollY*.12)+'px')}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// counters
function count(el){const text=el.textContent,nums=text.match(/\d+/g);if(!nums)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-k,3);let i=0;el.textContent=text.replace(/\d+/g,()=>Math.round(nums[i++]*e));if(k<1)requestAnimationFrame(f)})(t0)}
const seen=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;seen.unobserve(x.target);x.target.tagName==='B'?count(x.target):x.target.classList.add('seen')}),{threshold:.5});
$$('.stats b,h2').forEach(e=>seen.observe(e));
const num=$('#num');new MutationObserver(()=>{num.classList.remove('bump');void num.offsetWidth;num.classList.add('bump')}).observe(num,{childList:true});
// particles in hero
(function(){const c=$('#dots'),x=c.getContext('2d');let P=[],w,h,on=true;
function size(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;P=Array.from({length:Math.min(70,w/16|0)},()=>({x:Math.random()*w,y:Math.random()*h,a:(Math.random()-.5)*.5,b:(Math.random()-.5)*.5}))}
function draw(){if(on){x.clearRect(0,0,w,h);P.forEach((p,i)=>{p.x=(p.x+p.a+w)%w;p.y=(p.y+p.b+h)%h;x.fillStyle='#fff';x.globalAlpha=.7;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){x.globalAlpha=(1-d/110)*.4;x.strokeStyle='#fff';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}})}requestAnimationFrame(draw)}
new IntersectionObserver(es=>on=es[0].isIntersecting).observe(c);addEventListener('resize',size);size();draw()})();

// motion 3
(function(){const ring=$('.ring'),st=$('.stage');let a=0,v=.18,down=null,vis=true;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);
st.onpointerdown=e=>{down=e.clientX;st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(down!==null){const d=e.clientX-down;down=e.clientX;a+=d*.35;v=d*.15}};
st.onpointerup=st.onpointercancel=()=>down=null;
(function f(){if(vis){if(down===null){a+=v;v+=((v<0?-.18:.18)-v)*.03}ring.style.transform='rotateX(-6deg) rotateY('+a+'deg)'}requestAnimationFrame(f)})()})();
if(matchMedia('(hover:hover)').matches){const g=document.createElement('div');g.id='glow';document.body.append(g);
addEventListener('pointermove',e=>g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)',{passive:true});
$$('.card').forEach(c=>{c.onpointermove=e=>{const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*18+'deg');c.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*18+'deg');c.classList.add('tilt')};c.onpointerleave=()=>c.classList.remove('tilt')})}
addEventListener('click',e=>{if(!e.target.closest('.btn,.tabs button,.langs button'))return;for(let i=0;i<14;i++){const s=document.createElement('i'),t=i/14*6.283;s.className='spark';s.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px;background:'+['#c8202b','#1e9e5a','#ffd34d','#1f8fd0'][i%4]+';--x:'+Math.cos(t)*70+'px;--y:'+Math.sin(t)*70+'px';document.body.append(s);setTimeout(()=>s.remove(),750)}});

// open book
(function(){
function book(pages){const b=document.createElement('div');b.className='book';
b.innerHTML='<div class="pg lp"></div><div class="pg rp"></div><div class="leaf"><div class="pg front"></div><div class="pg back"></div></div>';
const [l,rt,leaf]=b.children,[f,bk]=leaf.children;let list=pages(),i=0,busy=false,seen=false,timer;
const set=(el,p)=>{el.classList.toggle('fit',!!p.fit);el.innerHTML=p.html};
const spread=n=>list[n%list.length];
function show(){set(l,spread(i)[0]);set(rt,spread(i)[1]);set(f,spread(i)[1]);set(bk,spread(i+1)[0])}
function turn(){if(busy||list.length<2)return;busy=true;set(f,spread(i)[1]);set(bk,spread(i+1)[0]);set(rt,spread(i+1)[1]);leaf.classList.add('turn');
setTimeout(()=>{if(!busy)return;i=(i+1)%list.length;leaf.classList.remove('turn');show();busy=false},950)}
const start=()=>{clearInterval(timer);if(seen)timer=setInterval(turn,2000)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;start()},{threshold:.2}).observe(b);
b.onclick=()=>{turn();start()};
b.reload=()=>{list=pages();i=0;busy=false;leaf.classList.remove('turn');show();start()};
show();return b}
const photo=(img,fit)=>({fit,html:'<img src="'+img.src+'" alt="">'});
const info=(title,body)=>({html:'<div class="txt"><strong>'+title+'</strong><div>'+body+'</div></div>'});
const cards=$$('#products .card');
$('#products .cards').before(book(()=>cards.map(c=>[photo(c.querySelector('img')),info(c.querySelector('h3').innerHTML,c.querySelector('p').innerHTML)])));
$$('#products .specs>div').forEach(d=>{const rows=[...d.querySelectorAll('tr')].map(t=>t.cells[0].innerHTML+': '+t.cells[1].innerHTML+'<br>').join('');
const imgs=[...d.querySelectorAll('.pair img')];d.querySelector('.pair').before(book(()=>imgs.map(m=>[photo(m,true),info(d.querySelector('h3').innerHTML,rows)])))});
const design=s=>({html:'<img src="'+s.querySelector('img').src+'" alt=""><span class="code">'+s.dataset.code+'</span>'});
const cat=book(()=>{const l=$$('.tabpane.on .sw'),out=[];for(let k=0;k<l.length;k+=2)out.push([design(l[k]),design(l[(k+1)%l.length])]);return out});
$('#products .tabs').after(cat);
$$('#products .tabs button').forEach(b=>b.addEventListener('click',()=>cat.reload()));
})();

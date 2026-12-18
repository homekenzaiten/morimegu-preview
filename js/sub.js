/* 森のめぐみ工房 下層ページ共通スクリプト（ライブラリ不要） */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
/* 見出しの文字分割 */
$$('[data-sp]').forEach(el=>{let k=0;const ch=c=>`<span style="animation-delay:${.07*k++}s">${c}</span>`;
  el.innerHTML=el.textContent.split(' ').map(w=>`<span style="display:inline-block;white-space:nowrap">${[...w].map(ch).join('')}</span>`).join(' ')});
setTimeout(()=>document.body.classList.add('ready'),80);
/* 出現アニメ・カウントアップ */
const countUp=el=>{const to=+el.dataset.count,t0=performance.now(),d=1600;
  const st=t=>{const p=Math.min(1,(t-t0)/d);el.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-count]',e.target).forEach(countUp);io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.ph2,.kanji').forEach(el=>io.observe(el));
/* スクロール連動 */
const hd=$('.hd'),prog=$('.progress'),sp=$('.spbar'),tl=$('.tl'),fill=$('.tl .fill'),steps=$$('.stp');
function tick(){const vh=innerHeight,y=scrollY;prog.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-vh)})`;
  hd.classList.toggle('solid',y>40);if(sp)sp.classList.toggle('show',y>vh*.5);
  if(tl){const r=tl.getBoundingClientRect(),h=Math.min(r.height,Math.max(0,vh*.6-r.top));fill.style.height=h+'px';
    steps.forEach(s=>s.classList.toggle('on',s.getBoundingClientRect().top<vh*.6))}}
addEventListener('scroll',()=>requestAnimationFrame(tick),{passive:true});addEventListener('resize',tick);tick();
/* メニュー */
const bg=$('.burger');bg.addEventListener('click',()=>{const o=document.body.classList.toggle('menu');bg.setAttribute('aria-expanded',o)});
$$('.drawer a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu')));
/* 絞り込み（施工事例・モデルハウス） */
$$('.chips[data-target]').forEach(g=>{const items=$$(g.dataset.target),cnt=$('.cnt b');
  $$('button',g).forEach(b=>b.addEventListener('click',()=>{$$('button',g).forEach(x=>x.classList.toggle('on',x===b));let n=0;
    items.forEach(it=>{const ok=b.dataset.f==='all'||it.dataset.f.split(' ').includes(b.dataset.f);it.classList.toggle('is-hide',!ok);
      if(ok){n++;it.classList.remove('pop');void it.offsetWidth;it.classList.add('pop','in')}});if(cnt)cnt.textContent=n}))});
/* スタッフ詳細 */
const md=$('.modal');
if(md){const close=()=>{md.classList.remove('open');md.setAttribute('aria-hidden','true')};
  $$('.st').forEach(b=>b.addEventListener('click',()=>{const d=b.dataset,img=$('.face img',b);
    $('.mi',md).innerHTML=img?`<img src="${img.getAttribute('src')}" alt="${d.name}" class="${img.className}">`:`<span class="ini">${d.name[0]}</span>`;
    $('.role',md).textContent=d.role;$('h3',md).textContent=d.name;$('.kana',md).textContent=d.kana;
    $('dl',md).innerHTML=JSON.parse(d.info).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
    $('blockquote',md).textContent=d.msg;md.classList.add('open');md.setAttribute('aria-hidden','false');$('.x',md).focus()}));
  $('.x',md).addEventListener('click',close);md.addEventListener('click',e=>{if(e.target===md)close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
/* お問い合わせフォーム（見本：送信はしません） */
const fm=$('#form');
if(fm){const set=k=>{$$('.ctabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));$$('[data-only]',fm).forEach(r=>r.classList.toggle('is-hide',!r.dataset.only.split(' ').includes(k)));
    $('#ftype').value=k;$('.fsend .btn').firstChild.textContent={visit:'見学を予約する ',catalog:'資料を請求する ',talk:'相談を申し込む '}[k]};
  $$('.ctabs button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.k)));
  const q=new URLSearchParams(location.search).get('type');set(['visit','catalog','talk'].includes(q)?q:'visit');
  fm.addEventListener('submit',e=>{e.preventDefault();fm.classList.add('is-hide');$('.ctabs').classList.add('is-hide');$('.thanks').classList.add('show');scrollTo({top:$('.thanks').offsetTop-120})})}
})();

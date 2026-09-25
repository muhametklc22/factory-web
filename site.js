(function () {
  const API = '/api';
  let publicData = null;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const page = location.pathname.split('/').pop() || 'index.html';
  const tr = { menu:['Ana Sayfa','Üretim','Ürünler','Kalite','Hakkımızda','Haberler','Galeri','Sipariş Takip','İletişim'], cta:'Teklif Al', hero:'Kabuğun altında bir asırlık lezzet.', footer:'Bültenimize kaydolun', form:'Mesajınız' };
  const en = { menu:['Home','Production','Products','Quality','About','News','Gallery','Track Order','Contact'], cta:'Get a Quote', hero:'A century of flavour beneath the shell.', footer:'Subscribe to our newsletter', form:'Your message' };
  function currentLang() { return localStorage.getItem('kf-lang') || 'tr'; }
  function setLang(lang) {
    localStorage.setItem('kf-lang', lang);
    const words = lang === 'en' ? en : tr;
    $$('[data-i18n]').forEach(el => { if (words[el.dataset.i18n]) el.textContent = words[el.dataset.i18n]; });
    $$('[data-lang]').forEach(el => el.textContent = lang === 'tr' ? 'EN' : 'TR');
  }
  function injectTools(data) {
    const nav = $('header nav'); if (!nav) return;
    const menu = $('.menu', nav);
    if (menu) {
      const links = [['haberler.html','Haberler','news'],['galeri.html','Galeri','gallery'],['siparis-takip.html','Sipariş Takip','track']];
      links.forEach(([href,label]) => { if (!menu.querySelector(`[href="${href}"]`)) { const a = document.createElement('a'); a.href=href; a.textContent=label; menu.appendChild(a); }});
    }
    if (!$('.top-tools', nav)) {
      const tools = document.createElement('div'); tools.className='top-tools';
      tools.innerHTML = `<div class="search-wrap"><button class="tool-btn search-toggle" title="Ara" aria-label="Ara">⌕</button><input aria-label="Site içinde ara" placeholder="Site içinde ara"><div class="search-results"></div></div><button class="tool-btn" data-theme title="Tema">☾</button><button class="tool-btn lang-toggle" data-lang title="Dil">TR|EN</button><a class="tool-btn cart-link" href="iletisim.html#teklif" title="Teklif sepeti">♧ <b class="cart-count">0</b></a>`;
      nav.appendChild(tools);
      const input = $('.search-wrap input', tools), results = $('.search-results', tools);
      $('.search-toggle', tools).addEventListener('click', () => { input.classList.toggle('open'); if (input.classList.contains('open')) input.focus(); });
      input.addEventListener('input', () => {
        const q = input.value.toLocaleLowerCase('tr-TR'); if (!q) return results.classList.remove('open');
        const all = [...(publicData.products||[]).map(x=>({title:x.name,url:'urunler.html'})), ...(publicData.news||[]).map(x=>({title:x.title,url:`haberler.html?id=${x.id}`})), ...(publicData.faq||[]).map(x=>({title:x.question,url:'kalite.html#sss'}))];
        results.innerHTML = all.filter(x=>x.title.toLocaleLowerCase('tr-TR').includes(q)).slice(0,6).map(x=>`<a href="${x.url}">${esc(x.title)}</a>`).join('') || '<span class="muted">Sonuç bulunamadı</span>';
        results.classList.add('open');
      });
      document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) results.classList.remove('open'); });
      $('[data-theme]', tools).addEventListener('click', () => { document.body.classList.toggle('light'); localStorage.setItem('kf-theme', document.body.classList.contains('light')?'light':'dark'); $('[data-theme]', tools).textContent = document.body.classList.contains('light') ? '☀' : '☾'; });
      $('[data-lang]', tools).addEventListener('click', () => setLang(currentLang()==='tr'?'en':'tr'));
    }
    if (data.announcement?.active && !$('.announcement')) { const band = document.createElement('div'); band.className='announcement'; band.textContent=data.announcement.text; document.querySelector('header').after(band); }
    if (!$('.price-ticker')) { const t=document.createElement('div'); t.className='price-ticker'; t.innerHTML=`<div class="price-track">${(data.prices||[]).map(x=>`<span>${esc(x.name)} <strong>${esc(x.value)} ${esc(x.unit||'TL/kg')}</strong></span>`).join('')}</div>`; (document.querySelector('.announcement')||document.querySelector('header')).after(t); }
    const footer = $('footer'); if (footer && !$('.newsletter', footer)) { const box=document.createElement('div'); box.className='newsletter'; box.innerHTML=`<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><strong data-i18n="footer">${tr.footer}</strong><form><input required type="email" placeholder="E-posta adresiniz"><button class="small-btn">Kaydol</button><span class="newsletter-msg"></span></form></div>`; footer.prepend(box); $('form',box).addEventListener('submit', async e=>{e.preventDefault(); const email=$('input',box).value; const r=await fetch(API+'/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})}); $('.newsletter-msg',box).textContent=(await r.json()).message||'E-posta geçersiz';}); }
  }
  function extras(data) {
    document.body.insertAdjacentHTML('afterbegin','<div class="progress"></div>');
    document.body.insertAdjacentHTML('beforeend','<button class="to-top">↑</button>');
    if (data.settings?.whatsapp) document.body.insertAdjacentHTML('beforeend',`<a class="whatsapp" href="https://wa.me/${data.settings.whatsapp}" aria-label="WhatsApp">◔</a>`);
    if (!localStorage.getItem('kf-cookie')) document.body.insertAdjacentHTML('beforeend','<div class="cookie">Bu site deneyiminizi iyileştirmek için çerez kullanır.<button>Kabul et</button></div>');
    $('.cookie button')?.addEventListener('click',()=>{localStorage.setItem('kf-cookie','1');$('.cookie').remove();});
    const top=$('.to-top'); window.addEventListener('scroll',()=>{ const h=document.documentElement; $('.progress').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'; top.classList.toggle('show',scrollY>450); }); top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
    if (data.maintenance && page !== 'admin.html') { document.body.innerHTML=`<div class="maintenance"><div class="card"><div class="eyebrow">Karadeniz Fındık</div><h1>Bakım çalışması</h1><p class="lead">Sitemiz kısa süre içinde yeniden hizmetinizde olacak.</p></div></div>`; }
  }
  function productPage(data) {
    const grid=$('#product-grid'); if (!grid) return;
    const render=()=>{ const q=($('#product-search')?.value||'').toLocaleLowerCase('tr-TR'), cat=$('#product-category')?.value||'', usdRate=Number(data.settings?.usdRate||34.5); const items=data.products.filter(x=>(!q||`${x.name} ${x.description}`.toLocaleLowerCase('tr-TR').includes(q))&&(!cat||x.category===cat)); grid.innerHTML=items.map(p=>`<article class="product"><img src="${esc(p.image)}" alt="${esc(p.name)}"><div><span class="badge">${esc(p.category)}</span><h3>${esc(p.name)}</h3><p class="muted">${esc(p.description)}</p><small class="muted">${esc(p.calibre)} · $${esc(p.price)}/kg ≈ ${(Number(p.price)*usdRate).toFixed(0)} TL/kg</small><div class="product-actions" style="margin-top:14px"><button class="small-btn add-quote" data-id="${p.id}">Teklife ekle</button></div></div></article>`).join('')||'<p class="muted">Ürün bulunamadı.</p>'; $$('.add-quote',grid).forEach(b=>b.onclick=()=>{const cart=JSON.parse(localStorage.getItem('kf-cart')||'[]'); if(!cart.includes(b.dataset.id))cart.push(b.dataset.id); localStorage.setItem('kf-cart',JSON.stringify(cart)); updateCount(); b.textContent='Eklendi ✓';});}; const updateCount=()=>{const n=(JSON.parse(localStorage.getItem('kf-cart')||'[]')).length; $$('.cart-count').forEach(x=>x.textContent=n);}; $('#product-search')?.addEventListener('input',render); $('#product-category')?.addEventListener('change',render); render(); updateCount();
    const calc=$('#price-calc'); if(calc) { const select=$('#calc-product'); if(select&&!select.options.length)select.innerHTML=data.products.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join(''); const update=()=>{const p=data.products.find(x=>x.id===$('#calc-product').value), t=+$('#calc-ton').value||0, k=$('#calc-roast').checked?1.16:1; $('#calc-result').textContent=p?`Tahmini toplam: $${(p.price*t*1000*k).toLocaleString('en-US',{maximumFractionDigits:0})}`:'Ürün seçin';}; ['#calc-product','#calc-ton','#calc-roast'].forEach(s=>$(s)?.addEventListener('input',update)); update(); }
    const nut=$('#nutrition'); if(nut) { const update=()=>{const g=+$('#nut-grams').value||0, f=g/100; $('#nut-result').textContent=`${Math.round(628*f)} kcal · Protein ${Math.round(15*f*10)/10} g · Yağ ${Math.round(61*f*10)/10} g · Lif ${Math.round(9.7*f*10)/10} g`;}; $('#nut-grams').addEventListener('input',update); update(); }
  }
  function newsPage(data) { const grid=$('#news-grid'); if(!grid)return; const id=new URLSearchParams(location.search).get('id'), n=id&&data.news.find(x=>x.id===id); if(n) { grid.innerHTML=`<article class="card"><div class="eyebrow">${esc(n.date)}</div><h1>${esc(n.title)}</h1><p class="lead">${esc(n.summary)}</p><p>${esc(n.body)}</p></article>`; return; } grid.innerHTML=data.news.filter(x=>x.published).map(n=>`<a class="card" href="haberler.html?id=${n.id}"><img src="${esc(n.image)}" alt="" style="aspect-ratio:16/8;object-fit:cover;border-radius:12px;margin-bottom:18px"><div class="eyebrow">${esc(n.date)}</div><h3>${esc(n.title)}</h3><p class="muted">${esc(n.summary)}</p></a>`).join(''); }
  function galleryPage(data) { const grid=$('#gallery-grid'); if(!grid)return; grid.innerHTML=data.gallery.map(g=>`<figure class="zoom"><img src="${esc(g.url)}" alt="${esc(g.title)}"><figcaption>${esc(g.title)}</figcaption></figure>`).join(''); $$('.zoom',grid).forEach(f=>f.addEventListener('click',()=>{const lb=$('.lightbox'),img=f.querySelector('img');if(lb&&img){lb.querySelector('img').src=img.src;lb.classList.add('open');}})); }
  function faqPage(data) { const box=$('#faq-list'); if(!box)return; box.innerHTML=data.faq.sort((a,b)=>(a.order||0)-(b.order||0)).map(x=>`<div class="faq-item"><button class="faq-q">${esc(x.question)} <span>+</span></button><div class="faq-a">${esc(x.answer)}</div></div>`).join(''); $$('.faq-q',box).forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open')); }
  function trackPage() { const form=$('#track-form'), result=$('#track-result'); if(!form)return; form.onsubmit=async e=>{e.preventDefault(); const r=await fetch(API+'/track?code='+encodeURIComponent($('#track-code').value)); const d=await r.json(); result.innerHTML=d.error?`<p class="muted">${esc(d.error)}</p>`:`<h2>${esc(d.status)}</h2><p>${esc(d.customer)} · ${esc(d.product)}</p><div class="timeline">${d.steps.map(s=>`<div class="timeline-item ${s.done?'done':''}">${esc(s.name)}</div>`).join('')}</div>`;}; }
  function testimonials(data) { const box=$('#testimonial-list'); if(box) box.innerHTML=(data.testimonials||[]).map(x=>`<article class="card"><div style="color:var(--accent)">★★★★★</div><p>“${esc(x.text)}”</p><strong>${esc(x.name)}</strong><small class="muted"> · ${esc(x.company)}</small></article>`).join(''); }
  function countdown(data) { const box=$('#harvest-countdown'); if(!box||!data.harvestDate)return; const tick=()=>{const diff=Math.max(0,new Date(data.harvestDate+'T08:00:00')-new Date()),s=Math.floor(diff/1000), days=Math.floor(s/86400), hours=Math.floor(s%86400/3600), mins=Math.floor(s%3600/60), secs=s%60; box.textContent=`${days} gün · ${hours} saat · ${mins} dk · ${secs} sn`;}; tick(); setInterval(tick,1000); }
  function forms() {
    const contact=$('#contact-form')||($('form')&&page==='iletisim.html'?$('form'):null);
    if(contact && !contact.dataset.bound) { contact.dataset.bound='1'; contact.onsubmit=async e=>{e.preventDefault(); const d=Object.fromEntries(new FormData(contact)); const r=await fetch(API+'/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}); const out=await r.json(); const n=$('.notice',contact.parentElement)||$('.notice'); if(n){n.textContent=out.message||out.error||'İşlem tamamlanamadı';n.style.display='block';} if(r.ok)contact.reset();}; }
    const quote=$('#quote-form'); if(quote) { const ids=JSON.parse(localStorage.getItem('kf-cart')||'[]'); const items=(publicData.products||[]).filter(x=>ids.includes(x.id)); const list=$('#quote-items'); if(list)list.innerHTML=items.length?items.map(x=>`<div class="card"><b>${esc(x.name)}</b><label>Miktar (ton)<input name="quantity_${x.id}" type="number" min="1" value="1"></label></div>`).join(''):'<p class="muted">Sepetiniz boş. Ürünler sayfasından ürün ekleyin.</p>'; quote.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(quote));d.items=items.map(x=>({id:x.id,name:x.name,quantity:d[`quantity_${x.id}`]||1}));const r=await fetch(API+'/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const out=await r.json();$('.notice',quote.parentElement).textContent=out.ok?'Teklif talebiniz alındı.':out.error||'Bir hata oluştu';$('.notice',quote.parentElement).style.display='block';}; }
  }
  async function boot() {
    try { publicData=await (await fetch(API+'/public')).json(); } catch(e) { return; }
    if (localStorage.getItem('kf-theme') === 'light') document.body.classList.add('light');
    injectTools(publicData); extras(publicData); setLang(currentLang());
    productPage(publicData); newsPage(publicData); galleryPage(publicData); faqPage(publicData); trackPage(); forms(); testimonials(publicData); countdown(publicData);
    fetch(API+'/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page})});
  }
  window.KF={get data(){return publicData;}, api:API}; boot();
})();

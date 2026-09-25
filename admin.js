(function () {
  const API = '/api';
  const root = document.querySelector('#admin-app');
  let token = localStorage.getItem('kf-admin-token') || '';
  let active = 'dashboard';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[c]));
  const labels = { products:'Ürünler', news:'Haberler', faq:'SSS', testimonials:'Yorumlar', gallery:'Galeri', orders:'Siparişler', prices:'Fiyatlar' };
  const configs = {
    products: { title:'Ürün', columns:['name','category','calibre','price','image'], fields:[['name','Ürün adı','input'],['category','Kategori','select','Natürel|Kavrulmuş|İşlenmiş'],['calibre','Kalibre','input'],['description','Açıklama','textarea'],['price','Fiyat (USD/kg)','number'],['image','Görsel URL','image']] },
    news: { title:'Haber', columns:['title','date','published'], fields:[['title','Başlık','input'],['summary','Özet','textarea'],['body','İçerik','textarea'],['date','Yayın tarihi','date'],['published','Yayında','checkbox'],['image','Görsel URL','image']] },
    faq: { title:'SSS', columns:['question','order'], fields:[['question','Soru','input'],['answer','Cevap','textarea'],['order','Sıra','number']] },
    testimonials: { title:'Yorum', columns:['name','company','rating'], fields:[['name','Ad Soyad','input'],['company','Firma','input'],['text','Yorum','textarea'],['rating','Puan','number']] },
    gallery: { title:'Galeri görseli', columns:['title','category','url'], fields:[['title','Başlık','input'],['category','Kategori','input'],['url','Görsel URL','image']] },
    orders: { title:'Sipariş', columns:['code','customer','product','quantity','status'], fields:[['code','Takip kodu','input'],['customer','Müşteri','input'],['product','Ürün','input'],['quantity','Miktar (ton)','number'],['status','Durum','select','Hazırlanıyor|Yolda|Teslim edildi']] },
    prices: { title:'Fiyat', columns:['name','value','unit'], fields:[['name','Ürün / kalite','input'],['value','Fiyat','number'],['unit','Birim','input']] }
  };
  async function call(path, options = {}) {
    options.headers = { ...(options.headers || {}), Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
    const response = await fetch(API + path, options);
    if (response.status === 401) { token = ''; localStorage.removeItem('kf-admin-token'); renderLogin(); throw new Error('Oturum sona erdi'); }
    return response.json();
  }
  function toast(message, error = false) {
    const node = document.createElement('div'); node.className = `toast${error ? ' error' : ''}`; node.textContent = message; document.body.append(node); setTimeout(() => node.remove(), 2600);
  }
  function renderLogin() {
    root.innerHTML = `<div class="login-wrap"><form class="login-box"><div class="eyebrow">KARADENİZ FINDIK</div><h1>Yönetim</h1><label>Kullanıcı adı<input name="username" value="admin" required></label><label>Şifre<input type="password" name="password" required></label><button class="admin-btn">Giriş yap</button><p class="muted">Varsayılan: admin / findik2024</p></form></div>`;
    root.querySelector('form').onsubmit = async event => {
      event.preventDefault();
      const response = await fetch(`${API}/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(new FormData(event.target))) });
      const result = await response.json();
      if (!response.ok) return toast(result.error || 'Giriş başarısız', true);
      token = result.token; localStorage.setItem('kf-admin-token', token); renderApp();
    };
  }
  const sections = [['dashboard','Dashboard'],['messages','Mesajlar'],['quotes','Teklifler'],['orders','Siparişler'],['products','Ürünler'],['prices','Fiyatlar'],['news','Haberler'],['faq','SSS'],['testimonials','Yorumlar'],['gallery','Galeri'],['subscribers','Aboneler'],['settings','Site Ayarları'],['log','Aktivite Logu'],['backup','Yedek / Dışa Aktar'],['password','Şifre Değiştir']];
  function renderApp() {
    root.innerHTML = `<div class="admin-shell"><aside class="admin-side"><div class="admin-brand">KARADENİZ<br>FINDIK <small>Yönetim</small></div><nav class="admin-nav">${sections.map(([id,title]) => `<button data-section="${id}">${title}</button>`).join('')}<button data-logout>Çıkış</button></nav></aside><main class="admin-main"><div class="admin-top"><button class="admin-menu-toggle" aria-label="Menüyü aç">☰</button><h1 id="admin-title">Dashboard</h1><a class="admin-btn ghost" href="index.html">Siteyi gör</a></div>${sections.map(([id]) => `<section id="sec-${id}" class="admin-section"></section>`).join('')}</main><div id="admin-modal" class="admin-modal"></div></div>`;
    root.querySelectorAll('[data-section]').forEach(button => button.onclick = () => { root.querySelector('.admin-side').classList.remove('open'); show(button.dataset.section); });
    root.querySelector('[data-logout]').onclick = () => { localStorage.removeItem('kf-admin-token'); token = ''; renderLogin(); };
    root.querySelector('.admin-menu-toggle').onclick = () => root.querySelector('.admin-side').classList.toggle('open');
    show(active);
  }
  async function show(name) {
    active = name;
    root.querySelectorAll('.admin-section').forEach(section => section.classList.remove('active'));
    const section = root.querySelector(`#sec-${name}`); if (!section) return;
    section.classList.add('active'); root.querySelector('#admin-title').textContent = sections.find(x => x[0] === name)?.[1] || name;
    if (name === 'dashboard') return renderDashboard(section);
    if (name === 'settings') return renderSettings(section);
    if (name === 'password') return renderPassword(section);
    if (name === 'backup') return renderBackup(section);
    if (name === 'prices') return renderPrices(section);
    if (['messages','quotes','subscribers','log'].includes(name)) return renderSpecial(section, name);
    return renderCollection(section, name);
  }
  async function renderDashboard(section) {
    const d = await call('/admin/dashboard');
    const cards = [['messages','Okunmamış mesaj'],['quotes','Açık teklifler'],['orders','Sipariş'],['subscribers','Abone'],['visits','Toplam ziyaret'],['today','Bugünkü ziyaret']];
    const max = Math.max(...Object.values(d.pages || {}), 1);
    section.innerHTML = `<div class="admin-grid six">${cards.map(([key,title]) => `<div class="admin-card"><span>${title}</span><b>${d[key] || 0}</b></div>`).join('')}</div><div class="admin-dashboard-grid"><div class="admin-card"><h3>Son 7 gün ziyaret</h3><div class="bar-chart">${d.last7.map(x => `<i style="height:${Math.max(3, x.count / Math.max(...d.last7.map(y => y.count), 1) * 160)}px"><span>${x.count}</span></i>`).join('')}</div></div><div class="admin-card page-bars"><h3>Sayfa görüntülenmeleri</h3>${Object.entries(d.pages || {}).map(([page,count]) => `<div class="page-bar"><span>${esc(page)}</span><i><b style="width:${Math.max(3,count / max * 100)}%"></b></i><strong>${count}</strong></div>`).join('') || '<p class="muted">Henüz ziyaret yok.</p>'}</div></div><div class="admin-card"><h3>Son mesajlar</h3>${(d.messagesList || []).map(x => `<p><b>${esc(x.ad)}</b> · ${esc(x.email)} <span class="muted">${esc(x.mesaj || '')}</span></p>`).join('') || '<p class="muted">Mesaj yok.</p>'}</div>`;
  }
  async function renderCollection(section, resource) {
    const rows = await call(`/admin/${resource}`); const config = configs[resource];
    section.innerHTML = `<div class="admin-actions"><button class="admin-btn" data-new>+ Yeni ${config.title}</button></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr>${config.columns.map(c => `<th>${c}</th>`).join('')}<th>İşlem</th></tr></thead><tbody>${rows.map(row => `<tr>${config.columns.map(c => `<td>${c === 'image' || c === 'url' ? `<img class="table-thumb" src="${esc(row[c])}" alt="">` : c === 'published' ? (row[c] ? 'Yayında' : 'Taslak') : esc(row[c])}</td>`).join('')}<td class="admin-actions"><button class="small-btn edit" data-id="${row.id}">Düzenle</button><button class="small-btn danger delete" data-id="${row.id}">Sil</button></td></tr>`).join('')}</tbody></table></div>`;
    section.querySelector('[data-new]').onclick = () => openEditor(resource, {});
    section.querySelectorAll('.edit').forEach(button => button.onclick = () => openEditor(resource, rows.find(row => row.id === button.dataset.id)));
    section.querySelectorAll('.delete').forEach(button => button.onclick = () => confirmDelete(resource, button.dataset.id));
  }
  function fieldMarkup(field, value, resource) {
    const [name, label, type, options] = field; const id = `field-${name}`;
    if (type === 'textarea') return `<label>${label}<textarea id="${id}" name="${name}" rows="4">${esc(value)}</textarea></label>`;
    if (type === 'select') return `<label>${label}<select id="${id}" name="${name}">${options.split('|').map(option => `<option ${option === value ? 'selected' : ''}>${option}</option>`).join('')}</select></label>`;
    if (type === 'checkbox') return `<label class="check-line"><input id="${id}" type="checkbox" name="${name}" ${value ? 'checked' : ''}> ${label}</label>`;
    if (type === 'image') return `<label>${label}<div class="upload-row"><input id="${id}" name="${name}" value="${esc(value)}" placeholder="assets/ornek.jpg"><input id="${id}-file" type="file" accept="image/*" hidden><button type="button" class="small-btn upload-btn" data-input="${id}">Dosya yükle</button></div><img id="${id}-preview" class="upload-preview" src="${esc(value)}" alt=""></label>`;
    return `<label>${label}<input id="${id}" type="${type}" name="${name}" value="${esc(value)}" ${name === 'price' || name === 'quantity' || name === 'rating' || name === 'order' ? 'step="any"' : ''}></label>`;
  }
  function openEditor(resource, row) {
    const config = configs[resource]; const modal = root.querySelector('#admin-modal');
    const fields = config.fields.map(field => fieldMarkup(field, row[field[0]], resource)).join('');
    const steps = resource === 'orders' ? `<div class="steps-editor"><div class="steps-head"><b>Sipariş adımları</b><button type="button" class="small-btn" id="add-step">+ Adım ekle</button></div><div id="steps-list">${(row.steps || []).map((step, index) => stepMarkup(step, index)).join('')}</div></div>` : '';
    modal.innerHTML = `<div class="modal-backdrop"><div class="modal-box"><div class="modal-head"><h2>${row.id ? 'Düzenle' : 'Yeni'} ${config.title}</h2><button type="button" class="modal-close">×</button></div><form id="editor-form" class="admin-form">${fields}${steps}<div class="modal-actions"><button type="button" class="admin-btn ghost modal-close">Vazgeç</button><button class="admin-btn">Kaydet</button></div></form></div></div>`;
    modal.classList.add('open');
    modal.querySelectorAll('.modal-close').forEach(button => button.onclick = closeModal);
    modal.querySelector('#editor-form').onsubmit = async event => {
      event.preventDefault(); const form = event.target; const value = Object.fromEntries(new FormData(form));
      config.fields.forEach(([name,,type]) => { if (type === 'checkbox') value[name] = form.elements[name].checked; if (['number'].includes(type)) value[name] = Number(value[name] || 0); });
      if (resource === 'orders') value.steps = [...modal.querySelectorAll('.step-edit')].map(item => ({ name:item.querySelector('[name="stepName"]').value, done:item.querySelector('[name="stepDone"]').checked }));
      const result = await call(`/admin/${resource}${row.id ? `/${row.id}` : ''}`, { method:row.id ? 'PUT' : 'POST', body:JSON.stringify(value) });
      if (result.error) return toast(result.error, true); closeModal(); toast('Kayıt kaydedildi'); show(resource);
    };
    modal.querySelectorAll('.upload-btn').forEach(button => button.onclick = () => {
      const input = modal.querySelector(`#${button.dataset.input}-file`); input.click(); input.onchange = () => { const file = input.files[0]; if (!file) return; if (file.size > 3 * 1024 * 1024) return toast('Görsel 3 MB altında olmalı', true); const reader = new FileReader(); reader.onload = async () => { const result = await call('/admin/upload', { method:'POST', body:JSON.stringify({ data:reader.result }) }); modal.querySelector(`#${button.dataset.input}`).value = result.url || ''; modal.querySelector(`#${button.dataset.input}-preview`).src = result.url || ''; toast('Görsel yüklendi'); }; reader.readAsDataURL(file); };
    });
    modal.querySelector('#add-step')?.addEventListener('click', () => { const list = modal.querySelector('#steps-list'); list.insertAdjacentHTML('beforeend', stepMarkup({name:'',done:false}, list.children.length)); bindStepRemove(list.lastElementChild); });
    modal.querySelectorAll('.step-edit').forEach(bindStepRemove);
  }
  function stepMarkup(step, index) { return `<div class="step-edit"><input name="stepName" value="${esc(step.name)}" placeholder="Adım adı"><label class="step-check"><input name="stepDone" type="checkbox" ${step.done ? 'checked' : ''}> Tamamlandı</label><button type="button" class="small-btn danger remove-step">Sil</button></div>`; }
  function bindStepRemove(node) { node.querySelector('.remove-step').onclick = () => node.remove(); }
  function closeModal() { const modal = root.querySelector('#admin-modal'); modal.classList.remove('open'); modal.innerHTML = ''; }
  function confirmDelete(resource, id) {
    const modal = root.querySelector('#admin-modal'); modal.innerHTML = `<div class="modal-backdrop"><div class="modal-box confirm-box"><h2>Kaydı sil?</h2><p>Bu işlem geri alınamaz.</p><div class="modal-actions"><button class="admin-btn ghost modal-close">Vazgeç</button><button class="admin-btn danger confirm-delete">Sil</button></div></div></div>`; modal.classList.add('open'); modal.querySelector('.modal-close').onclick = closeModal; modal.querySelector('.confirm-delete').onclick = async () => { const result = await call(`/admin/${resource}/${id}`, {method:'DELETE'}); if (result.error) return toast(result.error, true); closeModal(); toast('Kayıt silindi'); show(resource); };
  }
  async function renderPrices(section) {
    const rows = await call('/admin/prices'); section.innerHTML = `<div class="admin-card"><div class="admin-actions"><button class="admin-btn" data-add>+ Yeni fiyat</button><button class="admin-btn ghost" data-save>Değişiklikleri kaydet</button></div><div class="admin-table-wrap"><table class="admin-table inline-prices"><thead><tr><th>Kalem</th><th>Değer</th><th>Birim</th><th>İşlem</th></tr></thead><tbody>${rows.map(x => `<tr data-id="${x.id}"><td><input name="name" value="${esc(x.name)}"></td><td><input name="value" type="number" value="${esc(x.value)}"></td><td><input name="unit" value="${esc(x.unit)}"></td><td><button class="small-btn danger delete" data-id="${x.id}">Sil</button></td></tr>`).join('')}</tbody></table></div></div>`;
    section.querySelector('[data-save]').onclick = async () => { for (const row of section.querySelectorAll('tbody tr')) await call(`/admin/prices/${row.dataset.id}`, {method:'PUT', body:JSON.stringify({name:row.querySelector('[name="name"]').value,value:Number(row.querySelector('[name="value"]').value),unit:row.querySelector('[name="unit"]').value})}); toast('Fiyatlar kaydedildi'); };
    section.querySelector('[data-add]').onclick = () => openEditor('prices', {}); section.querySelectorAll('.delete').forEach(button => button.onclick = () => confirmDelete('prices', button.dataset.id));
  }
  async function renderSpecial(section, name) {
    const rows = await call(`/admin/${name}`); if (name === 'subscribers') {
      section.innerHTML = `<div class="admin-actions"><button class="admin-btn" id="csv">CSV indir</button></div><div class="admin-table-wrap"><table class="admin-table"><tr><th>E-posta</th><th>Tarih</th><th>İşlem</th></tr>${rows.map(x => `<tr><td>${esc(x.email)}</td><td>${esc(x.date)}</td><td><button class="small-btn danger delete" data-id="${x.id}">Sil</button></td></tr>`).join('')}</table></div>`;
      section.querySelector('#csv').onclick = () => { const blob = new Blob(['E-posta,Tarih\n' + rows.map(x => `${x.email},${x.date}`).join('\n')]); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aboneler.csv'; a.click(); };
    } else if (name === 'log') section.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><tr><th>Tarih</th><th>İşlem</th><th>Detay</th></tr>${rows.map(x => `<tr><td>${esc(x.date)}</td><td>${esc(x.action)}</td><td>${esc(x.detail)}</td></tr>`).join('')}</table></div>`;
    else section.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><tr><th>Kayıt</th><th>Durum</th><th>İşlem</th></tr>${rows.map(x => `<tr><td>${esc(x.ad || x.firma || x.subject || x.email || x.code || x.mesaj || 'Kayıt')}</td><td>${name === 'quotes' ? `<select class="quote-status" data-id="${x.id}"><option ${x.status==='Yeni'?'selected':''}>Yeni</option><option ${x.status==='İşlemde'?'selected':''}>İşlemde</option><option ${x.status==='Kapandı'?'selected':''}>Kapandı</option></select>` : esc(x.read ? 'Okundu' : 'Yeni')}</td><td>${name === 'messages' && !x.read ? `<button class="small-btn read" data-id="${x.id}">Okundu</button>` : ''}${name === 'messages' ? `<button class="small-btn danger delete" data-id="${x.id}">Sil</button>` : ''}</td></tr>`).join('')}</table></div>`;
    section.querySelectorAll('.delete').forEach(button => button.onclick = () => confirmDelete(name, button.dataset.id));
    section.querySelectorAll('.read').forEach(button => button.onclick = async () => { await call(`/admin/messages/${button.dataset.id}`, {method:'PUT', body:'{}'}); show(name); });
    section.querySelectorAll('.quote-status').forEach(select => select.onchange = async () => { await call(`/admin/quotes/${select.dataset.id}`, {method:'PUT', body:JSON.stringify({status:select.value})}); toast('Teklif durumu güncellendi'); });
  }
  async function renderSettings(section) {
    const d = await call('/admin/settings'); const social = d.social || {};
    section.innerHTML = `<form class="admin-form admin-card settings-form"><div class="settings-grid"><label>Firma adı<input name="company" value="${esc(d.company)}"></label><label>Telefon<input name="phone" value="${esc(d.phone)}"></label><label>WhatsApp<input name="whatsapp" value="${esc(d.whatsapp)}"></label><label>E-posta<input name="email" value="${esc(d.email)}"></label><label>Adres<input name="address" value="${esc(d.address)}"></label><label>Çalışma saatleri<input name="hours" value="${esc(d.hours)}"></label><label>Instagram<input name="instagram" value="${esc(social.instagram)}"></label><label>LinkedIn<input name="linkedin" value="${esc(social.linkedin)}"></label><label>USD kuru (TL)<input name="usdRate" type="number" step="0.01" value="${esc(d.usdRate || 34.5)}"></label><label>Hasat tarihi<input name="harvestDate" type="date" value="${esc(d.harvestDate)}"></label></div><label>Duyuru metni<input name="announcementText" value="${esc(d.announcement?.text)}"></label><label class="check-line"><input name="announcementActive" type="checkbox" ${d.announcement?.active ? 'checked' : ''}> Duyuru bandı aktif</label><label class="check-line"><input name="maintenance" type="checkbox" ${d.maintenance ? 'checked' : ''}> Bakım modu aktif</label><button class="admin-btn">Ayarları kaydet</button></form>`;
    section.querySelector('form').onsubmit = async event => { event.preventDefault(); const f = Object.fromEntries(new FormData(event.target)); f.usdRate = Number(f.usdRate || 34.5); f.maintenance = event.target.maintenance.checked; f.announcement = {text:f.announcementText, active:event.target.announcementActive.checked}; f.social = {instagram:f.instagram, linkedin:f.linkedin}; delete f.announcementText; delete f.announcementActive; delete f.instagram; delete f.linkedin; const result = await call('/admin/settings', {method:'PUT', body:JSON.stringify(f)}); if (result.error) return toast(result.error, true); toast('Ayarlar kaydedildi'); };
  }
  function renderPassword(section) { section.innerHTML = `<form class="admin-form admin-card"><label>Mevcut şifre<input type="password" name="oldPassword" required></label><label>Yeni şifre<input type="password" name="newPassword" minlength="6" required></label><button class="admin-btn">Şifreyi değiştir</button></form>`; section.querySelector('form').onsubmit = async event => { event.preventDefault(); const result = await call('/admin/password', {method:'POST', body:JSON.stringify(Object.fromEntries(new FormData(event.target)))}); toast(result.ok ? 'Şifre değiştirildi' : result.error, !result.ok); }; }
  async function renderBackup(section) { section.innerHTML = `<div class="admin-card"><p>Veritabanının güncel kopyasını indirin.</p><button class="admin-btn" id="export">JSON indir</button></div>`; section.querySelector('#export').onclick = async () => { const d = await call('/admin/export'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d,null,2)], {type:'application/json'})); a.download = 'karadeniz-findik-yedek.json'; a.click(); }; }
  if (token) renderApp(); else renderLogin();
})();

(() => {
  'use strict';
  const catalog = window.KiteRepository.getCatalog();
  const money = n => new Intl.NumberFormat('vi-VN', {style:'currency',currency:'VND'}).format(n);
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const logo = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M21 2 36 15 19 29 4 15 21 2Z" fill="#126879"/><path d="m21 2-2 27M4 15h32" stroke="#d9f2f3" stroke-width="1.7"/><path d="M19 29c-2 5 8 4 6 9" stroke="#126879" stroke-width="2" stroke-linecap="round"/></svg>';
  const socialLinks = () => {
    const links = [
      ['facebook', 'Facebook', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z"/></svg>'],
      ['tiktok', 'TikTok', '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="tiktok-shadow tiktok-cyan" d="M19.6 8.2a7.5 7.5 0 0 1-4.4-1.4v7.1a6 6 0 1 1-5.2-5.9v3.6a2.5 2.5 0 1 0 1.7 2.4V2h3.5a4.4 4.4 0 0 0 4.4 4.4v1.8Z"/><path class="tiktok-shadow tiktok-pink" d="M19.6 8.2a7.5 7.5 0 0 1-4.4-1.4v7.1a6 6 0 1 1-5.2-5.9v3.6a2.5 2.5 0 1 0 1.7 2.4V2h3.5a4.4 4.4 0 0 0 4.4 4.4v1.8Z"/><path class="tiktok-main" d="M19.6 8.2a7.5 7.5 0 0 1-4.4-1.4v7.1a6 6 0 1 1-5.2-5.9v3.6a2.5 2.5 0 1 0 1.7 2.4V2h3.5a4.4 4.4 0 0 0 4.4 4.4v1.8Z"/></svg>']
    ];
    return links.map(([key,label,icon]) => {
      const href = catalog.config.socialLinks?.[key];
      return href
        ? `<a class="social-link social-link--${key}" href="${escape(href)}" target="_blank" rel="noopener noreferrer" aria-label="Diều Độc Lạ trên ${label}" title="${label}">${icon}</a>`
        : `<button class="social-link social-link--${key}" type="button" disabled aria-label="${label}, chưa cài liên kết" title="Chưa cài liên kết ${label}">${icon}</button>`;
    }).join('');
  };
  const home = document.body.dataset.page === 'home';
  document.querySelector('#site-header').innerHTML = `<div class="site-head"><div class="container head-inner"><a class="brand" href="/">${logo}Diều Độc Lạ</a><nav class="nav-links" aria-label="Điều hướng chính"><a ${home?'class="active"':''} href="/">Trang chủ</a><a href="/#bo-suu-tap">Bộ sưu tập</a></nav><div class="header-actions"><div class="social-links" aria-label="Mạng xã hội">${socialLinks()}</div><button class="button outline head-contact" data-contact>Liên hệ Zalo ↗</button></div></div></div>`;
  document.querySelector('#site-footer').innerHTML = `<div class="container foot-inner"><div class="foot-brand"><strong>Diều Độc Lạ</strong><span>Cùng bạn thả diều, đón gió.</span></div><div class="footer-actions"><div class="social-links" aria-label="Mạng xã hội">${socialLinks()}</div><button class="button primary footer-contact" data-footer-contact>Liên hệ đặt hàng ↗</button></div></div>`;
  function contact() {
    const phone = catalog.config.zaloPhone.replace(/\D/g,'');
    if(phone) window.open('https://zalo.me/' + phone, '_blank', 'noopener,noreferrer');
  }
  document.querySelector('[data-contact]').onclick = contact;
  document.querySelector('[data-footer-contact]').onclick = contact;
  const backTop = document.createElement('button');
  backTop.type = 'button';
  backTop.className = 'back-top';
  backTop.setAttribute('aria-label', 'Cuộn lên đầu trang');
  backTop.title = 'Lên đầu trang';
  backTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  backTop.hidden = true;
  let footerVisible = false;
  document.body.append(backTop);
  function updateBackTop() {
    backTop.hidden = window.scrollY < 360 || footerVisible;
  }
  window.addEventListener('scroll', updateBackTop, {passive:true});
  const footerObserver = new IntersectionObserver(([entry]) => {
    footerVisible = entry.isIntersecting;
    updateBackTop();
  });
  footerObserver.observe(document.querySelector('#site-footer'));
  backTop.onclick = () => window.scrollTo({
    top:0,
    behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
  updateBackTop();
  const slugPart = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const variantKey = sku => `${slugPart(sku.model)}-${sku.size.toLowerCase().replace(',','-').replace(/\s+/g,'')}`;
  function productLink(p,s) { return `/san-pham/${encodeURIComponent(p.slug)}#${variantKey(s)}`; }
  if(home) {
    const heroImage = document.querySelector('#hero-image');
    const heroVisual = heroImage.parentElement;
    const slides = catalog.products[0]?.heroImages || [];
    if (slides.length) heroImage.src = slides[0];
    if (slides.length > 1) {
      let current = 0;
      const arrow = (direction, label, path) => `<button type="button" class="slide-arrow slide-${direction}" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
      heroVisual.insertAdjacentHTML('beforeend',
        arrow('prev','Ảnh trước','m15 6-6 6 6 6') +
        arrow('next','Ảnh tiếp theo','m9 6 6 6-6 6') +
        '<div class="slide-dots" aria-label="Chọn ảnh banner"></div><span class="sr-only" aria-live="polite"></span>');
      const dots = heroVisual.querySelector('.slide-dots');
      const status = heroVisual.querySelector('[aria-live]');
      function showSlide(index) {
        current = (index + slides.length) % slides.length;
        heroImage.src = slides[current];
        [...dots.children].forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
        status.textContent = `Ảnh ${current + 1} / ${slides.length}`;
      }
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Xem ảnh ' + (i + 1));
        dot.onclick = () => showSlide(i);
        dots.append(dot);
      });
      heroVisual.querySelector('.slide-prev').onclick = () => showSlide(current - 1);
      heroVisual.querySelector('.slide-next').onclick = () => showSlide(current + 1);
      let touchX = null;
      heroVisual.addEventListener('touchstart', e => { touchX = e.changedTouches[0].screenX; }, {passive:true});
      heroVisual.addEventListener('touchend', e => {
        if (touchX === null) return;
        const distance = e.changedTouches[0].screenX - touchX;
        if (Math.abs(distance) > 40) showSlide(current + (distance < 0 ? 1 : -1));
        touchX = null;
      }, {passive:true});
      showSlide(0);
    }
    const cards = [];
    catalog.products.forEach(p => {
      const seen = new Set();
      p.skus.forEach(s => {
        if(seen.has(s.model)) return;
        seen.add(s.model);
        cards.push(`<a class="card" href="${productLink(p,s)}"><div class="card-img"><img loading="lazy" src="${escape(s.image)}" alt="${escape(s.model)}"></div><div class="card-body"><div class="card-meta">${escape(p.name)} · ${escape(s.size)}</div><h3>${escape(s.model)}</h3><div class="card-bottom"><span>${money(s.price)}</span><span class="arrow" aria-hidden="true">↗</span></div></div></a>`);
      });
    });
    document.querySelector('#cards').innerHTML = cards.join('');
    
    return;
  }
  const slug = location.pathname.match(/^\/san-pham\/([^/]+)\/?$/)?.[1];
  const sourceProduct = catalog.products.find(p=>p.slug===slug) || null;
  const product = sourceProduct && {...sourceProduct, skus:sourceProduct.skus.filter(s=>catalog.config.showAccessories || s.accessory==='Diều riêng')};
  const view = document.querySelector('#product-view');
  if(!product) { view.innerHTML = '<div class="empty"><h2>Không tìm thấy sản phẩm</h2><p><a class="button primary" href="/">Về trang chủ</a></p></div>'; return; }
  let selected = product.skus.find(s=>variantKey(s)===decodeURIComponent(location.hash.slice(1))) || product.skus.find(s=>s.id===product.defaultSku) || product.skus[0];
  let activeMedia = 'sku';
  document.title = product.name + ' — Diều Độc Lạ';
  document.querySelector('#crumb-name').textContent = product.name;
  view.innerHTML = `<div class="product-grid"><section aria-label="Album sản phẩm"><div class="stage" id="stage"></div><div class="thumbs" id="thumbs" aria-label="Chọn ảnh hoặc video"></div></section><section class="product-info"><h1>${escape(product.name)}</h1><p class="muted-note">${escape(product.descriptionText)}</p><div class="price" id="price" aria-live="polite"></div><div class="muted-note price-note"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M14.8 8.7c-.6-.6-1.5-.9-2.7-.9-1.6 0-2.6.8-2.6 1.9 0 2.9 5.2 1.1 5.2 4.1 0 1.2-1 2-2.8 2-1.2 0-2.2-.4-2.9-1.1M12 6.5v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span>Giá tham khảo</span></div><div class="shipping-note"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="18" r="1.7" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="18" r="1.7" stroke="currentColor" stroke-width="1.8"/></svg><span>Ship COD toàn quốc chỉ 20K</span></div><hr class="divider"><div id="options"></div><button class="button primary order" id="order">Liên hệ đặt hàng ↗</button></section></div><section class="detail-section"><h2>Thông số kỹ thuật</h2><div class="spec-box"><dl class="spec-grid" id="specs"></dl></div></section><section class="detail-section"><h2>Mô tả chi tiết</h2><div class="description"><p>${escape(product.descriptionText)} Diều được bán riêng, chưa bao gồm dây và cuộn.</p>${product.description.map((src,i)=>`<img loading="lazy" src="${escape(src)}" alt="${escape(product.name)} — ảnh mô tả ${i+1}">`).join('')}</div></section>`;
  const stage = view.querySelector('#stage'), thumbs = view.querySelector('#thumbs');
  function mediaList() {
    const images = [...new Set([...selected.images, ...product.gallery].filter(Boolean))];
    const imageItems = images.map((src,i)=>({key:i===0?'sku':'image'+i,src}));
    const videoItems = product.videos.map((v,i)=>({key:'video'+i,src:v.src,poster:v.poster,video:true,number:i+1}));
    return [...imageItems.slice(0,1), ...videoItems, ...imageItems.slice(1)];
  }
  function showMedia() {
    const list = mediaList();
    const item = list.find(m=>m.key===activeMedia) || list[0];
    stage.innerHTML = item.video ? `<video controls controlslist="nodownload" autoplay muted playsinline preload="metadata" poster="${escape(item.poster)}" src="${escape(item.src)}"></video>` : `<img src="${escape(item.src)}" alt="${escape(selected.model)}">`;
    const media = stage.querySelector(item.video ? 'video' : 'img');
    const fitStage = () => {
      if (!stage.contains(media)) return;
      const width = item.video ? media.videoWidth : media.naturalWidth;
      const height = item.video ? media.videoHeight : media.naturalHeight;
      if (width && height) {
        stage.style.aspectRatio = `${width} / ${height}`;
        stage.style.setProperty('--media-ratio', String(width / height));
      }
    };
    media.addEventListener(item.video ? 'loadedmetadata' : 'load', fitStage, {once:true});
    fitStage();

    if (item.video) {
      media.addEventListener('contextmenu', event => event.preventDefault());
      media.muted = true;
      media.play().catch(() => {});
    }
    const index = list.findIndex(m=>m.key===item.key);
    stage.insertAdjacentHTML('beforeend', `<button type="button" class="slide-arrow slide-prev" aria-label="Ảnh hoặc video trước"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 6-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="slide-arrow slide-next" aria-label="Ảnh hoặc video tiếp theo"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`);
    const selectMedia = i => {
      activeMedia = list[(i + list.length) % list.length].key;
      showMedia();
    };
    stage.querySelector('.slide-prev').onclick = ()=>selectMedia(index-1);
    stage.querySelector('.slide-next').onclick = ()=>selectMedia(index+1);
    const thumbSignature = JSON.stringify(list.map(m => [m.key, m.src, m.poster]));
    if (thumbs.dataset.signature !== thumbSignature) {
      thumbs.dataset.signature = thumbSignature;
      thumbs.innerHTML = list.map((m,i)=>`<button class="thumb" data-media="${m.key}" aria-label="${m.video?'Video '+m.number:'Ảnh '+(i+1)}" aria-pressed="${m.key===item.key}"><img src="${escape(m.video?m.poster:m.src)}" alt="">${m.video?'<span class="play-mark">▶</span>':''}</button>`).join('');
      thumbs.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeMedia=b.dataset.media;showMedia();});
    }
    thumbs.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.media === item.key));
    });
  }
  let stageTouchX = null;
  stage.addEventListener('touchstart', e=>{
    stageTouchX = e.target.closest('video,button') ? null : e.changedTouches[0].screenX;
  }, {passive:true});
  stage.addEventListener('touchend', e=>{
    if(stageTouchX===null) return;
    const distance = e.changedTouches[0].screenX-stageTouchX;
    if(Math.abs(distance)>40) {
      const list = mediaList();
      const index = list.findIndex(m=>m.key===activeMedia);
      activeMedia = list[(Math.max(index,0)+(distance<0?1:-1)+list.length)%list.length].key;
      showMedia();
    }
    stageTouchX=null;
  }, {passive:true});
  const fields = [['model','Mẫu diều'],['size','Kích thước'], ...(catalog.config.showAccessories ? [['accessory','Phụ kiện']] : [])];
  function renderOptions() {
    view.querySelector('#price').textContent = money(selected.price);
    const options = view.querySelector('#options');
    options.innerHTML = fields.map(([field,label])=>{
      const values = [...new Set(product.skus.map(s=>s[field]))];
      return `<fieldset class="option-group"><legend>${label}</legend><div class="options">${values.map(value=>{
        const valid = product.skus.some(s=>s[field]===value && fields.every(([other])=>other===field || s[other]===selected[other]));
        return `<button class="option" data-field="${field}" data-value="${escape(value)}" aria-pressed="${selected[field]===value}" ${valid?'':'disabled'}>${escape(value)}</button>`;
      }).join('')}</div></fieldset>`;
    }).join('');
    options.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const match = product.skus.find(s=>s[b.dataset.field]===b.dataset.value && fields.every(([f])=>f===b.dataset.field || s[f]===selected[f]));
      if(!match) return;
      selected=match;activeMedia='sku';
      history.replaceState(null,'',productLink(product,selected));
      renderOptions();showMedia();
      const next = [...options.querySelectorAll('button')].find(el=>el.dataset.field===b.dataset.field && el.dataset.value===b.dataset.value);
      if(next) next.focus();
    });
    const specs = [['Mẫu đang chọn',selected.model],['Sải cánh',selected.size],...(catalog.config.showAccessories ? [['Phụ kiện',selected.accessory]] : []),...product.specs];
    view.querySelector('#specs').innerHTML = specs.map(([k,v])=>`<div class="spec-row"><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>`).join('');
  }
  view.querySelector('#order').onclick = contact;
  renderOptions();showMedia();
})();

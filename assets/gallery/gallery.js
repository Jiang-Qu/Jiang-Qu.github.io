/* Quiet Frame Gallery — 总览 / 国家详情 / 单张浏览 */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => d.replaceAll('-', '.');

  const overviewEl = $('#overview');
  const detailEl = $('#detail');
  const listEl = $('#countryList');
  const lightbox = $('#lightbox');

  let sortMode = 'country'; // 'country' | 'date'
  let currentTrip = null;
  let flatPhotos = [];      // 当前国家的照片平铺列表（含地区信息）
  let lbIndex = 0;
  let map = null;

  const tripPhotos = t => t.regions.reduce((n, r) => n + r.photos.length, 0);

  /* ---------------- 总览 ---------------- */
  function renderOverview() {
    const trips = [...TRIPS].sort((a, b) =>
      sortMode === 'country'
        ? a.country.localeCompare(b.country)
        : b.start.localeCompare(a.start) // 日期：最近的旅行排前
    );
    $('#tripCount').textContent =
      `${TRIPS.length} COUNTRIES · ${TRIPS.reduce((n, t) => n + tripPhotos(t), 0)} PHOTOS`;
    listEl.innerHTML = '';
    trips.forEach((t, i) => {
      const card = document.createElement('div');
      card.className = 'country-card';
      card.innerHTML = `
        <div class="cc-info">
          <div>
            <div class="cc-index">${pad(i + 1)} / ${sortMode === 'country' ? 'BY COUNTRY' : 'BY DATE'}</div>
            <h2 class="cc-name">${t.country}<span class="outline">${t.outline}</span></h2>
            <div class="cc-sub">${t.subtitle}</div>
          </div>
          <div class="cc-meta">
            <span><b>${fmt(t.start)}</b> – ${fmt(t.end)}</span>
            <span><b>${tripPhotos(t)}</b> PHOTOS</span>
          </div>
        </div>
        <div class="cc-cover">
          <img src="${t.cover}" alt="${t.country}" loading="lazy">
          <span class="cc-enter">ENTER →</span>
        </div>`;
      card.addEventListener('click', () => openTrip(t, $('img', card)));
      listEl.appendChild(card);
    });
  }

  $$('.sort-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.sort === sortMode) return;
      sortMode = btn.dataset.sort;
      $$('.sort-toggle button').forEach(b => b.classList.toggle('on', b === btn));
      renderOverview();
    });
  });

  /* ---------------- 苹果式放大铺开过渡 ---------------- */
  function zoomFrom(imgEl, done) {
    if (!imgEl) { done(); return; }
    const rect = imgEl.getBoundingClientRect();
    const clone = imgEl.cloneNode();
    clone.className = 'zoom-clone';
    Object.assign(clone.style, {
      left: rect.left + 'px', top: rect.top + 'px',
      width: rect.width + 'px', height: rect.height + 'px'
    });
    document.body.appendChild(clone);
    requestAnimationFrame(() => {
      Object.assign(clone.style, {
        left: '0px', top: '0px',
        width: window.innerWidth + 'px',
        height: window.innerHeight + 'px',
        opacity: '.15', borderRadius: '0px'
      });
    });
    setTimeout(() => { clone.remove(); }, 580);
    setTimeout(done, 120);
  }

  /* ---------------- 国家详情 ---------------- */
  function openTrip(trip, coverImg) {
    zoomFrom(coverImg, () => {
      currentTrip = trip;
      buildDetail(trip);
      overviewEl.style.display = 'none';
      detailEl.classList.add('open', 'view-fade');
      window.scrollTo(0, 0);
      if (location.hash !== '#' + trip.id) history.pushState(null, '', '#' + trip.id);
    });
  }

  function closeTrip() {
    detailEl.classList.remove('open', 'view-fade');
    overviewEl.style.display = '';
    overviewEl.classList.add('view-fade');
    setTimeout(() => overviewEl.classList.remove('view-fade'), 650);
    if (map) { map.remove(); map = null; }
    currentTrip = null;
    history.pushState(null, '', location.pathname);
  }

  function buildDetail(t) {
    $('#dTitle').innerHTML = `${t.country}<span class="outline">${t.outline}</span>`;
    $('#dMeta').innerHTML =
      `<span>${t.subtitle}</span><span>${fmt(t.start)} – ${fmt(t.end)}</span><span>${tripPhotos(t)} PHOTOS</span>`;

    flatPhotos = [];
    let no = 0;
    t.regions.forEach((r, ri) => {
      r.photos.forEach(p => {
        no++;
        flatPhotos.push({ ...p, no, region: r.name, regionIndex: ri, coords: r.coords });
      });
    });

    // 左侧地区列表
    const rl = $('#regionList');
    rl.innerHTML = '';
    t.regions.forEach((r, ri) => {
      const item = document.createElement('div');
      item.className = 'region-item';
      item.innerHTML = `
        <span class="no">${pad(ri + 1)}</span>
        <span class="name">${r.name}</span>
        <span class="dates">${r.dates}</span>`;
      item.addEventListener('click', () => {
        $('#region-' + ri).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      rl.appendChild(item);
    });

    // 右侧照片流（按地区分组）
    const flow = $('#photoFlow');
    flow.innerHTML = '';
    t.regions.forEach((r, ri) => {
      const sec = document.createElement('section');
      sec.className = 'region-section';
      sec.id = 'region-' + ri;
      sec.innerHTML = `
        <div class="region-head">
          <span class="no">${pad(ri + 1)}</span>
          <span class="name">${r.name}</span>
          <span class="dates">${r.dates}</span>
        </div>
        <div class="photo-grid"></div>`;
      const grid = $('.photo-grid', sec);
      flatPhotos.filter(p => p.regionIndex === ri).forEach(p => {
        const fig = document.createElement('figure');
        fig.className = 'photo-card';
        fig.innerHTML = `
          <div class="photo-frame">
            <img src="${p.src}" alt="${p.region}" loading="lazy">
            <span class="photo-no">${pad(p.no)}</span>
          </div>
          <figcaption class="photo-cap">
            <span class="rname">${p.region}</span>
            <span>${fmt(p.date)}</span>
          </figcaption>`;
        fig.addEventListener('click', () => openLightbox(p.no - 1, $('img', fig)));
        grid.appendChild(fig);
      });
      flow.appendChild(sec);
    });

    initMap(t);
  }

  /* ---------------- 地图 ---------------- */
  function initMap(t) {
    if (map) { map.remove(); map = null; }
    map = L.map('map', {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd', maxZoom: 18
    }).addTo(map);
    const bounds = [];
    t.regions.forEach((r, ri) => {
      bounds.push(r.coords);
      const icon = L.divIcon({ className: '', html: `<div class="map-pin" data-r="${ri}">${pad(ri + 1)}</div>` });
      const marker = L.marker(r.coords, { icon }).addTo(map);
      marker.on('click', () => {
        $('#region-' + ri).scrollIntoView({ behavior: 'smooth', block: 'start' });
        $$('.map-pin').forEach(el => el.classList.toggle('active', +el.dataset.r === ri));
      });
    });
    map.fitBounds(bounds, { padding: [34, 34] });
  }

  /* ---------------- 单张 Lightbox ---------------- */
  function renderLightbox() {
    const p = flatPhotos[lbIndex];
    $('#lbImg').src = p.src;
    $('#lbRegion').textContent = `${pad(p.no)} · ${p.region}`;
    $('#lbSub').textContent = `${currentTrip.country} — ${currentTrip.subtitle} · ${fmt(p.date)}`;
    $('#lbCounter').textContent = `${lbIndex + 1} / ${flatPhotos.length}`;
    // 预加载前后两张，切换更顺滑
    [lbIndex - 1, lbIndex + 1].forEach(i => {
      if (flatPhotos[i]) { const im = new Image(); im.src = flatPhotos[i].src; }
    });
  }

  function openLightbox(i, thumbImg) {
    lbIndex = i;
    renderLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    // 从缩略图放大到全屏的过渡
    if (thumbImg) {
      const rect = thumbImg.getBoundingClientRect();
      const clone = thumbImg.cloneNode();
      clone.className = 'zoom-clone';
      Object.assign(clone.style, {
        left: rect.left + 'px', top: rect.top + 'px',
        width: rect.width + 'px', height: rect.height + 'px', zIndex: 310
      });
      document.body.appendChild(clone);
      const target = $('#lbImg');
      requestAnimationFrame(() => {
        const tr = target.getBoundingClientRect();
        Object.assign(clone.style, {
          left: tr.left + 'px', top: tr.top + 'px',
          width: tr.width + 'px', height: tr.height + 'px'
        });
      });
      setTimeout(() => clone.remove(), 580);
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  const step = d => {
    lbIndex = (lbIndex + d + flatPhotos.length) % flatPhotos.length;
    renderLightbox();
  };

  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => step(-1));
  $('#lbNext').addEventListener('click', () => step(1));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lb-stage')) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    } else if (e.key === 'Escape' && currentTrip) {
      closeTrip();
    }
  });

  $('#backBtn').addEventListener('click', closeTrip);
  window.addEventListener('popstate', () => {
    const t = TRIPS.find(x => '#' + x.id === location.hash);
    if (t) { if (currentTrip !== t) openTrip(t, null); }
    else if (currentTrip) closeTrip();
  });

  /* ---------------- 启动 ---------------- */
  renderOverview();
  const initial = TRIPS.find(x => '#' + x.id === location.hash);
  if (initial) openTrip(initial, null);
})();

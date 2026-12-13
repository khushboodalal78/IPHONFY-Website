document.addEventListener('DOMContentLoaded', async () => {
  if (window.IPHONFYDatabase) {
    await IPHONFYDatabase.init();
    const cloudProducts = await IPHONFYDatabase.getProducts();
    if (cloudProducts.length) localStorage.setItem('iphonfy_products', JSON.stringify(cloudProducts));
  }

  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');

  if (header) {
    header.innerHTML = `
      <header class="site-navbar">
        <nav class="nav-container" aria-label="Main navigation">
          <div class="brand">
            <a href="admin.html" class="brand-mark" aria-label="Open IPHONFY Admin Panel" title="IPHONFY Admin">i</a>
            <a href="index.html" aria-label="Go to IPHONFY homepage">IPHONFY</a>
          </div>

          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-menu">
            <span></span><span></span><span></span>
          </button>

          <div class="nav-menu" id="main-menu">
            <a class="nav-link ${location.pathname.endsWith('old-iphones.html') ? 'active' : ''}" href="old-iphones.html">Old iPhones</a>
            <a class="nav-link ${location.pathname.endsWith('international-iphones.html') ? 'active' : ''}" href="international-iphones.html">International iPhones</a>
            <a class="nav-link ${location.pathname.endsWith('accessories.html') ? 'active' : ''}" href="accessories.html">Accessories</a>
            <a class="nav-link ${location.pathname.endsWith('why-us.html') ? 'active' : ''}" href="why-us.html">Why Us</a>
            <a class="contact-button ${location.pathname.endsWith('contact.html') ? 'active' : ''}" href="contact.html">Contact Us <span aria-hidden="true">&rarr;</span></a>
          </div>
        </nav>
      </header>`;

    const menuToggle = header.querySelector('.menu-toggle');
    const navMenu = header.querySelector('.nav-menu');

    menuToggle?.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        navMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      }
    });

    document.addEventListener('click', (event) => {
      if (!header.contains(event.target) && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      }
    });

    navMenu?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="border-t border-black/10 bg-white py-10">
        <div class="max-w-6xl mx-auto px-5 grid gap-6 sm:grid-cols-2 items-center text-sm text-neutral-500">
          <div>
            <div class="font-bold text-lg text-black">IPHONFY</div>
            <p class="mt-1">International &amp; Pre-Owned iPhones · Gohana</p>
          </div>
          <div class="sm:text-right">
            <p>Valmiki Chowk, near Bajaj Palace</p>
            <p class="mt-1">Gohana, Haryana</p>
          </div>
        </div>
        <div class="max-w-6xl mx-auto px-5 mt-10 border-t border-black/10 pt-10 text-center text-sm text-neutral-500">
          <p class="mt-1"><a href="admin.html" class="hover:text-[#0071e3]">Admin Panel</a></p>
        </div>
      </footer>`;
  }

  const featuredGrid = document.querySelector('#featured-grid');
  if (featuredGrid) {
    const storedProducts = JSON.parse(localStorage.getItem('iphonfy_products') || 'null');
    const phones = storedProducts?.length ? storedProducts.slice(0, 4) : [
      {name:'iPhone 16',category:'International',price:'₹—',color:'#8098aa'},
      {name:'iPhone 15',category:'International',price:'₹—',color:'#95a7b7'},
      {name:'iPhone 14',category:'Pre-Owned',price:'₹—',color:'#9bb1cf'},
      {name:'iPhone 13',category:'Pre-Owned',price:'₹—',color:'#c8b69d'}
    ];

    featuredGrid.innerHTML = phones.map((phone) => `
      <article class="featured-card reveal category-card rounded-3xl bg-[#f5f5f7] p-5 text-center transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div class="featured-phone mx-auto h-48 rounded-2xl bg-gradient-to-br from-neutral-800 to-black flex items-center justify-center overflow-hidden">
          <div class="!relative !left-auto !bottom-auto !transform-none !w-24 !h-44 !border-[4px] !rounded-[1.8rem] !shadow-xl visual-phone" style="background:linear-gradient(145deg,#eef4f8,${phone.color||'#8098aa'})"></div>
        </div>
        <p class="mt-5 text-xs text-[#0071e3] font-medium">${phone.category}</p>
        <h3 class="mt-1 text-xl font-semibold">${phone.name}</h3>
        <p class="mt-2 text-neutral-500">${phone.price || 'Contact for price'}</p>
      </article>`).join('');
  }

  const productGrid = document.querySelector('#product-grid');
  if (productGrid) {
    const storedProducts = JSON.parse(localStorage.getItem('iphonfy_products') || 'null');
    const pageCategory = document.body.dataset.category;

    const internationalFallback = [
      {name:'iPhone 17 Pro Max',model:'17',storage:'256GB',price:'₹—',category:'International',status:'In Stock',color:'#4d5964'},
      {name:'iPhone 17 Pro',model:'17',storage:'256GB',price:'₹—',category:'International',status:'In Stock',color:'#3e4652'},
      {name:'iPhone 17',model:'17',storage:'128GB',price:'₹—',category:'International',status:'In Stock',color:'#8098aa'},
      {name:'iPhone 16 Pro Max',model:'16',storage:'256GB',price:'₹—',category:'International',status:'In Stock',color:'#4d5964'},
      {name:'iPhone 16 Pro',model:'16',storage:'128GB',price:'₹—',category:'International',status:'In Stock',color:'#3e4652'},
      {name:'iPhone 16',model:'16',storage:'128GB',price:'₹—',category:'International',status:'Limited',color:'#8098aa'},
      {name:'iPhone 15 Pro Max',model:'15',storage:'256GB',price:'₹—',category:'International',status:'In Stock',color:'#5d6268'},
      {name:'iPhone 15',model:'15',storage:'128GB',price:'₹—',category:'International',status:'In Stock',color:'#95a7b7'}
    ];
    const preOwnedFallback = [
      {name:'iPhone 14 Pro Max',model:'14',storage:'256GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'91',color:'#5a4b46'},
      {name:'iPhone 14',model:'14',storage:'128GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'89',color:'#9bb1cf'},
      {name:'iPhone 13 Pro',model:'13',storage:'128GB',price:'₹—',category:'Pre-Owned',status:'Limited',battery:'87',color:'#8d9a91'},
      {name:'iPhone 13',model:'13',storage:'128GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'90',color:'#c8b69d'},
      {name:'iPhone 12',model:'12',storage:'64GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'84',color:'#6f7b86'},
      {name:'iPhone 11',model:'11',storage:'64GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'82',color:'#9dc4b5'},
      {name:'iPhone XR',model:'XR',storage:'64GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'79',color:'#df9b9b'},
      {name:'iPhone SE',model:'SE',storage:'64GB',price:'₹—',category:'Pre-Owned',status:'In Stock',battery:'88',color:'#d6d6d4'}
    ];
    const accessoryFallback = [
      {name:'MagSafe Clear Case',model:'Case',storage:'Universal',price:'₹—',category:'Accessories',status:'In Stock',color:'#9dd4ff'},
      {name:'20W USB-C Charger',model:'Charger',storage:'20W',price:'₹—',category:'Accessories',status:'In Stock',color:'#d5d5da'},
      {name:'Tempered Glass',model:'Protection',storage:'Full Cover',price:'₹—',category:'Accessories',status:'In Stock',color:'#75bde8'},
      {name:'Fast Charging Cable',model:'Charger',storage:'Type-C',price:'₹—',category:'Accessories',status:'Limited',color:'#c2a7d8'},
      {name:'Premium Leather Case',model:'Case',storage:'All Models',price:'₹—',category:'Accessories',status:'In Stock',color:'#9a765f'},
      {name:'Wireless Earphones',model:'Audio',storage:'Bluetooth',price:'₹—',category:'Accessories',status:'In Stock',color:'#f1f1f3'},
      {name:'Magnetic Power Bank',model:'Power',storage:'5000mAh',price:'₹—',category:'Accessories',status:'In Stock',color:'#8f9aa8'}
    ];

    const fallback = pageCategory === 'pre-owned' ? preOwnedFallback : pageCategory === 'accessories' ? accessoryFallback : internationalFallback;
    const products = storedProducts?.length ? storedProducts : fallback;

    let activeFilter = 'All';
    const renderProducts = () => {
      const search = document.querySelector('#product-search')?.value.trim().toLowerCase() || '';
      const filtered = products.filter((product) => {
        const matchesFilter = activeFilter === 'All' || product.model === activeFilter;
        const matchesSearch = product.name.toLowerCase().includes(search);
        const isAvailable = product.status !== 'Out of Stock';
        const matchesCategory = pageCategory ? product.category.toLowerCase() === pageCategory : true;
        return matchesFilter && matchesSearch && isAvailable && matchesCategory;
      });

      productGrid.innerHTML = filtered.map((product) => {
        const isAccessory = product.category === 'Accessories';
        const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
        const battery = product.battery ? `${product.battery}% Battery` : '';
        return `
          <article class="product-card reveal">
            <div class="product-visual">
              <span class="status-pill">${product.status === 'Limited' ? 'Limited Stock' : product.category}</span>
              ${images.length
                ? `<img class="actual-product-image" src="${images[0]}" alt="${product.name}"><button class="product-gallery-button" type="button" data-gallery="${encodeURIComponent(JSON.stringify(product))}" aria-label="Open ${product.name} gallery"></button>${images.length>1?`<span class="gallery-count">1 / ${images.length}</span>`:''}`
                : isAccessory
                  ? `<div class="accessory-visual" style="--accent:${product.color || '#9dd4ff'}"></div>`
                  : `<div class="phone-mini" style="--phone-color:${product.color || '#8098aa'}"></div>`}
            </div>
            <div class="p-5">
              <div class="flex items-center justify-between gap-3">
                <p class="text-xs font-bold uppercase tracking-[.14em] text-[#0071e3]">${isAccessory ? product.model : `iPhone ${product.model}`}</p>
                <p class="text-xs font-semibold text-neutral-400">${product.storage}</p>
              </div>
              <h3 class="mt-2 text-xl font-semibold">${product.name}</h3>
              ${battery && !isAccessory ? `<p class="mt-2 text-sm font-bold text-emerald-600">🔋 ${battery}</p>` : ''}
              ${product.variant ? `<p class="mt-1 text-xs text-neutral-400">${product.variant}</p>` : ''}
              <div class="mt-5 flex items-center justify-between gap-3">
                <span class="text-sm font-semibold text-neutral-500">${product.price && product.price !== '₹—' ? product.price : 'Price on WhatsApp'}</span>
                <button type="button" class="grid h-10 w-10 place-items-center rounded-full bg-[#1d1d1f] text-white transition hover:-translate-y-1 hover:bg-[#0071e3]" data-details="${encodeURIComponent(JSON.stringify(product))}" aria-label="View ${product.name} details">↗</button>
              </div>
            </div>
          </article>`;
      }).join('');

      const emptyState = document.querySelector('#empty-state');
      if (emptyState) emptyState.classList.toggle('hidden', filtered.length !== 0);
      productGrid.querySelectorAll('.reveal').forEach((card) => requestAnimationFrame(() => card.classList.add('in')));
    };

    document.querySelectorAll('.filter-chip').forEach((chip) => chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((item) => item.classList.remove('active'));
      chip.classList.add('active'); activeFilter = chip.dataset.filter; renderProducts();
    }));
    document.querySelector('#product-search')?.addEventListener('input', renderProducts);
    renderProducts();

    productGrid.querySelectorAll('[data-gallery],[data-details]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const product = JSON.parse(decodeURIComponent(button.dataset.gallery || button.dataset.details));
        window.openProductModal(product);
      });
    });
  }

  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('in'));
  }

  const hero = document.querySelector('.hero-glow');
  if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.12, 90);
          hero.style.setProperty('--hero-offset', `${offset}px`);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  const sellForm = document.querySelector('#sell-form');
  if (sellForm) {
    sellForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(sellForm);
      const message = `Hi IPHONFY, I want to sell/exchange my iPhone.\nModel: ${data.get('model')}\nStorage: ${data.get('storage')}\nCondition: ${data.get('condition')}\nBattery Health: ${data.get('battery') || 'Not provided'}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  }

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const message = `Hi IPHONFY, I want to make an enquiry.\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nInterest: ${data.get('interest')}\nMessage: ${data.get('message')}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  }

  const batteryForm = document.querySelector('#battery-form');
  if (batteryForm) {
    const dateInput = document.querySelector('#appointment-date');
    const minimumDate = new Date();
    minimumDate.setDate(minimumDate.getDate() + 1);
    const formatDate = (date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
    dateInput.min = formatDate(minimumDate);

    batteryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(batteryForm);
      const appointment = {id:Date.now().toString(36),name:data.get('name'),phone:data.get('phone'),model:data.get('model'),date:data.get('date'),time:data.get('time'),issue:data.get('issue')||'Not provided',status:'Pending',createdAt:new Date().toISOString()};
      const appointments = JSON.parse(localStorage.getItem('iphonfy_appointments') || '[]');
      appointments.unshift(appointment);
      localStorage.setItem('iphonfy_appointments', JSON.stringify(appointments));
      if (window.IPHONFYDatabase?.isCloudEnabled) {
        IPHONFYDatabase.addAppointment(appointment).catch(() => {});
      }
      const message = `Hi IPHONFY, I want a battery replacement appointment.\nName: ${appointment.name}\nPhone: ${appointment.phone}\nModel: ${appointment.model}\nPreferred Date: ${appointment.date}\nPreferred Time: ${appointment.time}\nIssue: ${appointment.issue}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      batteryForm.reset();
      alert('Appointment request saved. WhatsApp par request bheji gayi hai.');
    });
  }

  const aiButton = document.querySelector('#ai-desk-button');
  const aiPanel = document.querySelector('#ai-desk-panel');
  const aiClose = document.querySelector('#ai-desk-close');
  const aiMessages = document.querySelector('#ai-desk-messages');
  const aiForm = document.querySelector('#ai-desk-form');
  const aiInput = document.querySelector('#ai-desk-input');
  const openAiDesk = () => { aiPanel?.classList.add('is-open'); aiButton?.setAttribute('aria-expanded','true'); aiInput?.focus(); };
  const closeAiDesk = () => { aiPanel?.classList.remove('is-open'); aiButton?.setAttribute('aria-expanded','false'); };
  aiButton?.addEventListener('click', () => aiPanel.classList.contains('is-open') ? closeAiDesk() : openAiDesk());
  aiClose?.addEventListener('click', closeAiDesk);

  const aiReply = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('battery')) return 'Battery replacement ke liye “Battery Replacement Appointment” form bhar sakte hain. Model, phone number aur preferred date/slot bhejein.';
    if (lower.includes('stock') || lower.includes('available')) return 'Current stock International iPhones, Pre-Owned iPhones aur Accessories pages par available hai. Exact model ke liye WhatsApp par confirmation le sakte hain.';
    if (lower.includes('exchange') || lower.includes('sell')) return 'Old iPhone exchange ke liye model, storage, condition aur battery health WhatsApp par bhejein. Hum fair valuation batayenge.';
    if (lower.includes('location') || lower.includes('address') || lower.includes('where')) return 'IPHONFY: Valmiki Chowk, near Bajaj Palace, Gohana, Haryana.';
    if (lower.includes('price') || lower.includes('cost')) return 'Price model, storage aur condition ke hisaab se update hota hai. Available iPhone choose karke WhatsApp enquiry bhejein.';
    if (lower.includes('warranty')) return 'Pre-Owned iPhones par 3 month warranty available hai. Terms specific device ke hisaab se confirm kiye jayenge.';
    return 'Main iPhone availability, battery replacement, exchange, accessories aur store location mein help kar sakta hoon.';
  };
  const addAiMessage = (text,type) => { if(!aiMessages)return; const message=document.createElement('div'); message.className=`ai-message ${type}`; message.textContent=text; aiMessages.appendChild(message); aiMessages.scrollTop=aiMessages.scrollHeight; };

  document.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () => {
    const replies={battery:'Battery replacement appointment',stock:'Please check iPhone stock',exchange:'I want to sell or exchange',location:'Store location'};
    const text=replies[button.dataset.question]; addAiMessage(text,'user'); window.setTimeout(() => addAiMessage(aiReply(text),'bot'),350);
  }));
  aiForm?.addEventListener('submit', (event) => { event.preventEvent?.(); event.preventDefault(); const text=aiInput.value.trim(); if(!text)return; addAiMessage(text,'user'); aiInput.value=''; window.setTimeout(() => addAiMessage(aiReply(text),'bot'),350); });

  const heroPhone = document.querySelector('.hero-phone-shell');
  if (heroPhone && !window.matchMedia('(pointer: coarse)').matches) {
    heroPhone.addEventListener('pointermove', (event) => {
      const rect = heroPhone.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroPhone.style.setProperty('--ry', `${x * 14}deg`);
      heroPhone.style.setProperty('--rx', `${y * -12}deg`);
    });

    heroPhone.addEventListener('pointerleave', () => {
      heroPhone.style.setProperty('--ry', '0deg');
      heroPhone.style.setProperty('--rx', '0deg');
    });
  }

  const floatingBadge = document.querySelector('[data-floating-badge]');
  if (floatingBadge && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let badgeTicking = false;

    const updateFloatingBadge = () => {
      const size = floatingBadge.offsetWidth;
      const sidePadding = window.innerWidth < 640 ? 10 : 18;
      const travel = Math.max(0, (window.innerWidth - size - sidePadding * 2) * 0.38);
      const wave = (Math.sin(window.scrollY / 1200) + 1) / 2;
      const floatY = Math.sin(window.scrollY / 620) * 4;
      const angle = window.scrollY * 0.08;

      floatingBadge.style.setProperty('--badge-x', `${sidePadding + travel * wave}px`);
      floatingBadge.style.setProperty('--badge-y', `${floatY}px`);
      floatingBadge.style.setProperty('--ring-angle', `${angle}deg`);
      badgeTicking = false;
    };

    window.addEventListener('scroll', () => {
      if (!badgeTicking) {
        window.requestAnimationFrame(updateFloatingBadge);
        badgeTicking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', updateFloatingBadge);
    updateFloatingBadge();
  }

  if (document.querySelector('#product-grid')) {
    const galleryStyle = document.createElement('style');
    galleryStyle.textContent = `
      .product-detail-modal{position:fixed;inset:0;z-index:100;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.72);backdrop-filter:blur(12px)}
      .product-detail-modal.is-open{display:flex}.product-detail-panel{position:relative;width:min(920px,100%);max-height:90vh;overflow:auto;border-radius:28px;background:#fff;box-shadow:0 30px 100px rgba(0,0,0,.35)}
      .product-detail-close{position:absolute;right:16px;top:16px;z-index:3;width:42px;height:42px;border:0;border-radius:50%;background:rgba(255,255,255,.92);font-size:22px;cursor:pointer}.product-detail-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.75fr)}
      .product-main-image{width:100%;height:520px;object-fit:cover;background:#ececf0}.product-thumbnails{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:12px}.product-thumb{height:72px;width:100%;object-fit:cover;border:2px solid transparent;border-radius:10px;cursor:pointer;background:#ececf0}.product-thumb.active{border-color:#0071e3}.product-detail-info{padding:28px}.battery-row{margin-top:18px;border:1px solid rgba(0,0,0,.07);border-radius:16px;padding:14px}.battery-bar{height:8px;margin-top:10px;border-radius:999px;background:#e5e5ea;overflow:hidden}.battery-bar span{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#2997ff,#34c759)}
      .actual-product-image{width:100%;height:100%;object-fit:cover}.gallery-count{position:absolute;right:12px;bottom:12px;z-index:3;border-radius:999px;background:rgba(0,0,0,.72);color:#fff;padding:6px 9px;font-size:11px;font-weight:800}.product-gallery-button{position:absolute;inset:0;z-index:2;border:0;background:transparent;cursor:pointer}
      @media(max-width:760px){.product-detail-grid{grid-template-columns:1fr}.product-main-image{height:360px}.product-detail-info{padding:22px}.product-thumbnails{padding:10px}.product-thumb{height:58px}}
    `;
    document.head.appendChild(galleryStyle);

    const modal = document.createElement('div');
    modal.className = 'product-detail-modal';
    modal.innerHTML = `<div class="product-detail-panel" role="dialog" aria-modal="true" aria-label="Product details"><button class="product-detail-close" type="button" aria-label="Close gallery">×</button><div class="product-detail-grid"><div><img class="product-main-image" alt="Product preview"><div class="product-thumbnails"></div></div><div class="product-detail-info"><p class="detail-category text-xs font-bold uppercase tracking-[.14em] text-[#0071e3]"></p><h2 class="detail-name mt-2 text-3xl font-semibold"></h2><p class="detail-storage mt-3 text-neutral-500"></p><p class="detail-price mt-5 text-xl font-bold"></p><div class="battery-row"><div class="flex justify-between text-sm"><strong>Battery Health</strong><span class="battery-value">—</span></div><div class="battery-bar"><span></span></div></div><a class="detail-whatsapp mt-6 flex justify-center rounded-full bg-[#25D366] px-5 py-3 font-bold text-white" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div></div>`;
    document.body.appendChild(modal);

    const closeModal = () => modal.classList.remove('is-open');
    modal.querySelector('.product-detail-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

    window.openProductModal = (product) => {
      const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
      const mainImage = modal.querySelector('.product-main-image');
      const thumbnails = modal.querySelector('.product-thumbnails');
      modal.querySelector('.detail-category').textContent = product.category;
      modal.querySelector('.detail-name').textContent = product.name;
      modal.querySelector('.detail-storage').textContent = `${product.storage}${product.variant ? ` · ${product.variant}` : ''}`;
      modal.querySelector('.detail-price').textContent = product.price && product.price !== '₹—' ? product.price : 'Price on WhatsApp';
      const battery = Number(product.battery || 0);
      modal.querySelector('.battery-value').textContent = battery ? `${battery}%` : 'Not specified';
      modal.querySelector('.battery-bar span').style.width = `${battery || 0}%`;
      modal.querySelector('.detail-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`Hi IPHONFY, I want details for ${product.name}`)}`;

      if (images.length) {
        mainImage.src = images[0];
        mainImage.alt = `${product.name} condition photo`;
        thumbnails.innerHTML = images.map((image, index) => `<img class="product-thumb ${index===0?'active':''}" src="${image}" alt="${product.name} photo ${index+1}" data-index="${index}">`).join('');
        thumbnails.querySelectorAll('.product-thumb').forEach((thumb) => thumb.addEventListener('click', () => {
          thumbnails.querySelectorAll('.product-thumb').forEach((item) => item.classList.remove('active'));
          thumb.classList.add('active');
          mainImage.src = images[Number(thumb.dataset.index)];
        }));
      } else {
        mainImage.src = '';
        mainImage.alt = 'No product photo uploaded';
        thumbnails.innerHTML = '<p class="col-span-5 text-center text-sm text-neutral-400">Images not uploaded yet</p>';
      }
      modal.classList.add('is-open');
    };
  }

  const warrantyStyle = document.createElement('style');
  warrantyStyle.textContent = `
    .warranty-marquee{width:100%;overflow:hidden;border-top:1px solid rgba(41,151,255,.18);border-bottom:1px solid rgba(41,151,255,.18);background:linear-gradient(90deg,#07111d,#0d1d31 50%,#07111d);color:#fff}
    .warranty-marquee-track{display:flex;width:max-content;animation:warrantyMove 22s linear infinite}.warranty-marquee-track:hover{animation-play-state:paused}.warranty-marquee-set{display:flex;align-items:center;gap:28px;white-space:nowrap;padding:11px 14px;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}.warranty-marquee-set span:first-child{color:#2997ff}.warranty-marquee-set i{color:#2997ff;font-style:normal;font-size:16px}
    @keyframes warrantyMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @media(max-width:639px){.warranty-marquee-set{gap:20px;padding:10px 12px;font-size:10px;letter-spacing:.12em}}
  `;
  document.head.appendChild(warrantyStyle);

  if (!document.querySelector('.warranty-marquee')) {
    const hero = document.querySelector('main > section:first-of-type') || document.querySelector('body > section:first-of-type');
    if (hero) {
      const marquee = document.createElement('section');
      marquee.className = 'warranty-marquee';
      marquee.setAttribute('aria-label', 'Warranty information');
      const line = '3 MONTH WARRANTY ON OLD IPHONES';
      const set = `<div class="warranty-marquee-set"><span>${line}</span><i>◆</i><span>CHECKED &amp; TESTED</span><i>◆</i><span>${line}</span><i>◆</i><span>BUY WITH CONFIDENCE</span><i>◆</i></div>`;
      marquee.innerHTML = `<div class="warranty-marquee-track">${set}${set}</div>`;
      hero.insertAdjacentElement('afterend', marquee);
    }
  }

  const googleReviewLink = document.querySelector('#google-review-link');
  if (googleReviewLink) {
    const configuredUrl = localStorage.getItem('iphonfy_google_review_url');
    if (configuredUrl) googleReviewLink.href = configuredUrl;
    if (window.IPHONFYDatabase?.isCloudEnabled) {
      IPHONFYDatabase.getSetting('google_review_url').then((url) => {
        if (url) googleReviewLink.href = url;
      });
    }
  }
});

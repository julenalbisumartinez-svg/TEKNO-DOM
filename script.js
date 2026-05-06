/* ===================================
   TEKNO — script.js
   =================================== */

'use strict';

// ─── DATA ─────────────────────────────────────────────────────────────────────

const PRODUKTUAK = [
  {
    id: 1, izena: 'iPhone 15 Pro Max', kategoria: 'Telefonoak',
    prezioa: 1299, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.9, iritziak: 1243, insignia: 'berria',
    deskribapena: 'Apple-ren telefonorik indartsuena. A17 Pro txipa, titanio-gorputza eta kamera sistema bikaina. Argazki eta bideo profesionalak nahi badituzu, hau da zure aukera.'
  },
  {
    id: 2, izena: 'Samsung Galaxy S24 Ultra', kategoria: 'Telefonoak',
    prezioa: 1199, prezioa_zaharra: 1349,
    irudia: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 987, insignia: 'eskaintza',
    deskribapena: 'S Pen sartuta. 200MP kamera eta inteligentzia artifizialeko funtzio aurreratuak. Android munduko gailerua.'
  },
  {
    id: 3, izena: 'Google Pixel 9 Pro', kategoria: 'Telefonoak',
    prezioa: 999, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 654, insignia: 'berria',
    deskribapena: 'Google-ren AI-z hornitutako telefono onena. Argazki garbienak eta eguneratze luzeena Android gailuetan.'
  },
  {
    id: 4, izena: 'MacBook Pro 16" M3 Max', kategoria: 'Ordenagailuak',
    prezioa: 3499, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=75&auto=format&fit=crop',
    balorazioa: 5.0, iritziak: 2145, insignia: 'berria',
    deskribapena: 'M3 Max txipak 16 nukleo ditu. Liquid Retina XDR pantaila eta 22 orduko bateria iraupena. Kreatzaile eta programatzaileentzat ezinbestekoa.'
  },
  {
    id: 5, izena: 'Dell XPS 15 OLED', kategoria: 'Ordenagailuak',
    prezioa: 1899, prezioa_zaharra: 2199,
    irudia: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 876, insignia: 'eskaintza',
    deskribapena: 'OLED pantailarekin eta Intel Core i9 prozesagailuarekin. Windows munduko ordenagailurik ederrena.'
  },
  {
    id: 6, izena: 'iPad Pro 13" M4', kategoria: 'Tabletak',
    prezioa: 1299, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.9, iritziak: 1567, insignia: 'berria',
    deskribapena: 'Ultra Retina XDR pantaila OLED-ekin. M4 txip boteretsuena. Apple Pencil Pro eta Magic Keyboard onartzen ditu.'
  },
  {
    id: 7, izena: 'Samsung Galaxy Tab S9 Ultra', kategoria: 'Tabletak',
    prezioa: 1099, prezioa_zaharra: 1249,
    irudia: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 432, insignia: 'eskaintza',
    deskribapena: 'DeX modua, S Pen barne eta 14.6 hazbeteko Super AMOLED pantaila. Android tableten erreferentzia.'
  },
  {
    id: 8, izena: 'Sony WH-1000XM5', kategoria: 'Audio',
    prezioa: 329, prezioa_zaharra: 379,
    irudia: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 3214, insignia: 'eskaintza',
    deskribapena: 'Mundu mailako zaraten berdintzaile onena. 30 orduko bateria eta hainbat gailurekin aldi berean konektatzeko aukera.'
  },
  {
    id: 9, izena: 'Apple AirPods Pro 2', kategoria: 'Audio',
    prezioa: 249, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 5678, insignia: null,
    deskribapena: 'H2 txipa eta zaraten berdintzaile aktibo bikoitza. Ur eta izerdiaren aurkako erresistentzia IP54.'
  },
  {
    id: 10, izena: 'Bose QuietComfort Ultra', kategoria: 'Audio',
    prezioa: 399, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 1123, insignia: 'berria',
    deskribapena: 'Immersive Audio teknologiarekin. Hotsak ingurumen osotan biltzen zaituzten sentsazioa ematen du. Komfortaren erregea.'
  },
  {
    id: 11, izena: 'Apple Watch Ultra 2', kategoria: 'Erlojuak',
    prezioa: 799, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.9, iritziak: 2341, insignia: 'berria',
    deskribapena: 'Abenturarako eginda. Titanio-gorputza, GPS bikoitza eta 36 orduko bateria iraupena. MIL-STD-810H ziurtagiria.'
  },
  {
    id: 12, izena: 'Samsung Galaxy Watch 6 Classic', kategoria: 'Erlojuak',
    prezioa: 349, prezioa_zaharra: 399,
    irudia: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.5, iritziak: 876, insignia: 'eskaintza',
    deskribapena: 'Birakatu bezel klasikoa itzuli da. Osasun-jarraipen aurreratua eta diseinurik ederrena Android munduan.'
  },
  {
    id: 13, izena: 'Garmin Fenix 7 Solar', kategoria: 'Erlojuak',
    prezioa: 699, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 1456, insignia: null,
    deskribapena: 'Eguzki-energia bidezko karga eta 18 eguneko bateria iraupena. GPS zehatza mendi eta itsasoen ertz guztietara.'
  },
  {
    id: 14, izena: 'Sony A7 IV Mirrorless', kategoria: 'Kamerak',
    prezioa: 2499, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.9, iritziak: 1876, insignia: null,
    deskribapena: '33MP sensor osoko eta 4K60p bideoarekin. Fotografi eta bideo profesionalentzako aukera paregabea.'
  },
  {
    id: 15, izena: 'DJI Mini 4 Pro', kategoria: 'Droneak',
    prezioa: 759, prezioa_zaharra: 849,
    irudia: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 2134, insignia: 'eskaintza',
    deskribapena: '249 gramopean eta 4K/60fps grabaketa. Ikusmen-sentsorea 360° bihurtzen da oztopoak saihesteko.'
  },
  {
    id: 16, izena: 'ASUS ROG Zephyrus G16', kategoria: 'Ordenagailuak',
    prezioa: 2299, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 987, insignia: 'berria',
    deskribapena: 'RTX 4090 eta AMD Ryzen 9. 240Hz OLED pantaila gamerren ametsaren bihurtzeko. Hotsen sistema aurreratua.'
  },
  {
    id: 17, izena: 'LG OLED C3 55"', kategoria: 'Telebistak',
    prezioa: 1299, prezioa_zaharra: 1599,
    irudia: 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834a?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 4321, insignia: 'eskaintza',
    deskribapena: 'Pixel autoak argiztatzea eta itzelezko kontraste infinitua. G-Sync eta FreeSync Premium-ekin PS5 eta Xbox-entzat apropos.'
  },
  {
    id: 18, izena: 'Samsung Neo QLED 65"', kategoria: 'Telebistak',
    prezioa: 1799, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 2134, insignia: null,
    deskribapena: 'Mini LED atzeko argiztatzearekin irudirik biziena. 4K 144Hz pantaila jokoetarako eta edukiarentzat.'
  },
  {
    id: 19, izena: 'Nintendo Switch OLED', kategoria: 'Joko-konsolak',
    prezioa: 349, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 8934, insignia: null,
    deskribapena: '7 hazbeteko OLED pantaila biziarekin. Etxean telebistara konektatu edo bidaian eraman. Jolasteko modu guztiak zure esku.'
  },
  {
    id: 20, izena: 'PlayStation 5 Slim', kategoria: 'Joko-konsolak',
    prezioa: 449, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.9, iritziak: 12456, insignia: 'berria',
    deskribapena: 'SSD azkarra eta 4K jokoak 120fps-ra. DualSense kontrol haptikoa esperientzia berria eskaintzen du. Diseinu berritu eta txikiagoa.'
  },
  {
    id: 21, izena: 'Xbox Series X', kategoria: 'Joko-konsolak',
    prezioa: 499, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 7823, insignia: null,
    deskribapena: '12 teraflops potentzia eta Game Pass sarbidea. Atzerako bateragarritasun osoa Xbox One eta 360 jokoekin.'
  },
  {
    id: 22, izena: 'Dyson V15 Detect', kategoria: 'Etxea',
    prezioa: 649, prezioa_zaharra: 749,
    irudia: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 3456, insignia: 'eskaintza',
    deskribapena: 'Laserak hautsa ikusgai egiten du. Sentsore pikotsegurua garbitze-eraginkortasun zehatza neurtzen du. 60 minutuko iraupena.'
  },
  {
    id: 23, izena: 'Nespresso Vertuo Next', kategoria: 'Etxea',
    prezioa: 179, prezioa_zaharra: 219,
    irudia: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.5, iritziak: 5678, insignia: 'eskaintza',
    deskribapena: 'Centrifusion teknologia aldatezinarekin kafe perfektua. WiFi bidez konektatua eta Nespresso app-arekin kontrolatua.'
  },
  {
    id: 24, izena: 'LG PuriCare 360° Aire', kategoria: 'Etxea',
    prezioa: 499, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.4, iritziak: 1234, insignia: 'berria',
    deskribapena: 'HEPA iragazkia eta 360° airea garbitzea. ThinQ app bidez kontrolatu. Gela handietarako CADR handia.'
  },
  {
    id: 25, izena: 'GoPro HERO12 Black', kategoria: 'Kamerak',
    prezioa: 399, prezioa_zaharra: 449,
    irudia: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 4321, insignia: 'eskaintza',
    deskribapena: '5.3K bideoa eta 27MP argazkia. 10m-rainoko urpeko erabilera. HyperSmooth 6.0 egonkortasuna. Abentura guztietarako.'
  },
  {
    id: 26, izena: 'Anker 200W GaN Kargagailua', kategoria: 'Osagarriak',
    prezioa: 89, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 2345, insignia: null,
    deskribapena: '4 portu (2 USB-C, 2 USB-A) eta 200W potentzia osoa. GaN teknologiak tamaina txikia eta eraginkortasun handia bermatzen ditu.'
  },
  {
    id: 27, izena: 'Samsung 990 Pro SSD 2TB', kategoria: 'Osagarriak',
    prezioa: 179, prezioa_zaharra: 219,
    irudia: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 1876, insignia: 'eskaintza',
    deskribapena: '7450 MB/s irakurketa abiadura. PCIe 4.0 NVMe M.2. PS5 eta ordenagailu portatilentzako biltegi azkarrena.'
  },
  {
    id: 28, izena: 'Logitech MX Master 3S', kategoria: 'Osagarriak',
    prezioa: 109, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.7, iritziak: 6543, insignia: null,
    deskribapena: '8K DPI sentsorea eta MagSpeed gurpila. Hiru gailu arte aldatzeko Logi Bolt eta Bluetooth bidez. Ergonomia gorena.'
  },
  {
    id: 29, izena: 'Apple HomePod 2', kategoria: 'Etxea',
    prezioa: 329, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.5, iritziak: 2134, insignia: 'berria',
    deskribapena: 'Soinu espazial amaigabea sala osoan. Siri bizkorrago eta etxeko automatizaziorako gune nagusia. Apple ekosistemaren bihotza.'
  },
  {
    id: 30, izena: 'Rode NT-USB+ Mikrofonoa', kategoria: 'Audio',
    prezioa: 169, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.8, iritziak: 3456, insignia: 'berria',
    deskribapena: 'Podcast eta streamgileentzako aukera profesionala. Erabiltzeko erraza, soinu garbia eta USB-C konexioa. Studio kalitatea etxean.'
  },
  {
    id: 31, izena: 'Kindle Paperwhite 11', kategoria: 'Tabletak',
    prezioa: 139, prezioa_zaharra: 159,
    irudia: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.6, iritziak: 7234, insignia: 'eskaintza',
    deskribapena: '300 ppi pantaila, eguzkipean irakurtzea erraza. 10 asteko bateria iraupena. Milioika liburu Amazon-en katalogoan.'
  },
  {
    id: 32, izena: 'Belkin Boost↑Charge Pro 3-en-1', kategoria: 'Osagarriak',
    prezioa: 149, prezioa_zaharra: null,
    irudia: 'https://images.unsplash.com/photo-1609692814858-f7cd2f0afa4f?w=500&q=75&auto=format&fit=crop',
    balorazioa: 4.5, iritziak: 2345, insignia: null,
    deskribapena: 'iPhone, AirPods eta Apple Watch aldi berean kargatu. MagSafe bateragarria eta diseinu txukuna lan-mahaian.'
  }
];

const KATEGORIAK = [
  { izena: 'Telefonoak', ikonoa: '📱' },
  { izena: 'Ordenagailuak', ikonoa: '💻' },
  { izena: 'Tabletak', ikonoa: '📲' },
  { izena: 'Audio', ikonoa: '🎧' },
  { izena: 'Erlojuak', ikonoa: '⌚' },
  { izena: 'Kamerak', ikonoa: '📷' },
  { izena: 'Droneak', ikonoa: '🚁' },
  { izena: 'Telebistak', ikonoa: '📺' },
  { izena: 'Joko-konsolak', ikonoa: '🎮' },
  { izena: 'Etxea', ikonoa: '🏠' },
  { izena: 'Osagarriak', ikonoa: '🔌' }
];

// ─── STATE ─────────────────────────────────────────────────────────────────────

let saskia = JSON.parse(localStorage.getItem('tekno_saskia') || '[]');
let gogokoak = JSON.parse(localStorage.getItem('tekno_gogokoak') || '[]');
let filtroAktibo = 'all';
let ordenaAktibo = 'default';
let bistaratutako = 12;
let filtratutako = [...PRODUKTUAK];

// ─── DOM REFS ──────────────────────────────────────────────────────────────────

const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ─── HELPERS ───────────────────────────────────────────────────────────────────

function formatPrice(n) {
  return n.toLocaleString('eu-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
}

function buildStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ─── INIT — single DOMContentLoaded ───────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Grab all DOM refs here, after DOM is ready
  const loader         = $('loader');
  const header         = $('header');
  const cursor         = $('cursor');
  const cursorFollower = $('cursor-follower');
  const searchBtn      = $('search-btn');
  const searchOverlay  = $('search-overlay');
  const searchClose    = $('search-close');
  const searchInput    = $('search-input');
  const searchResults  = $('search-results');
  const cartBtn        = $('cart-btn');
  const cartSidebar    = $('cart-sidebar');
  const cartOverlay    = $('cart-overlay');
  const cartClose      = $('cart-close');
  const cartItems      = $('cart-items');
  const cartFooter     = $('cart-footer');
  const cartCount      = $('cart-count');
  const cartTotalEl    = $('cart-total-price');
  const hamburger      = $('hamburger');
  const mobileMenu     = $('mobile-menu');
  const modalOverlay   = $('modal-overlay');
  const modalClose     = $('modal-close');
  const modalBody      = $('modal-body');
  const productsGrid   = $('products-grid');
  const filterTabsCont = $('filter-tabs');
  const sortSelect     = $('sort-select');
  const loadMoreBtn    = $('load-more-btn');
  const kategoriak     = $('kategoriak-grid');
  const toastCont      = $('toast-container');

  // ─── LOADER: hide after 1700ms regardless of image loading ────────────────
  setTimeout(() => {
    loader.classList.add('hidden');
    // Run init after loader hides
    try {
      init();
    } catch (e) {
      console.error('Init error:', e);
    }
  }, 1700);

  // ─── CURSOR ───────────────────────────────────────────────────────────────

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let cursorActive = false;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
    if (!cursorActive) {
      cursorActive = true;
      cursor.classList.add('active');
      cursorFollower.classList.add('active');
      document.body.classList.add('cursor-ready');
    }
  });

  function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ─── HEADER SCROLL ────────────────────────────────────────────────────────

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ─── HAMBURGER ────────────────────────────────────────────────────────────

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link').forEach(l => {
    l.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });

  // ─── SEARCH ───────────────────────────────────────────────────────────────

  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput.focus(), 300);
  });
  searchClose.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });

  function closeSearch() {
    searchOverlay.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSearch();
      closeCart();
      closeModal();
    }
  });

  let searchTimeout;
  searchInput.addEventListener('input', e => {
    clearTimeout(searchTimeout);
    const q = e.target.value.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = ''; return; }
    searchTimeout = setTimeout(() => renderSearchResults(q), 250);
  });

  function renderSearchResults(q) {
    const found = PRODUKTUAK.filter(p =>
      p.izena.toLowerCase().includes(q) || p.kategoria.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!found.length) {
      searchResults.innerHTML = '<p style="color:var(--white-dim);font-size:0.85rem">Ez da produkturik aurkitu</p>';
      return;
    }
    searchResults.innerHTML = found.map((p, i) => `
      <div class="search-item" style="animation-delay:${i*0.05}s" data-id="${p.id}">
        <img src="${p.irudia}" alt="${p.izena}" loading="lazy" />
        <div class="search-item-info">
          <div class="search-item-name">${p.izena}</div>
          <div class="search-item-price">${formatPrice(p.prezioa)}</div>
        </div>
      </div>
    `).join('');
    searchResults.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = parseInt(el.dataset.id);
        const prod = PRODUKTUAK.find(p => p.id === id);
        closeSearch();
        setTimeout(() => openModal(prod), 400);
      });
    });
  }

  // ─── CART ─────────────────────────────────────────────────────────────────

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  function openCart()  { cartSidebar.classList.add('open'); cartOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('open'); document.body.style.overflow = ''; }

  function saveCart() {
    localStorage.setItem('tekno_saskia', JSON.stringify(saskia));
  }

  function addToCart(prod) {
    const existing = saskia.find(i => i.id === prod.id);
    if (existing) {
      existing.kopurua++;
    } else {
      saskia.push({ ...prod, kopurua: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`✅ ${prod.izena} saskian gehitu da`);
  }

  function removeFromCart(id) {
    saskia = saskia.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
  }

  // Expose to inline onclick handlers
  window.removeFromCart = removeFromCart;

  function changeQty(id, delta) {
    const item = saskia.find(i => i.id === id);
    if (!item) return;
    item.kopurua += delta;
    if (item.kopurua <= 0) removeFromCart(id);
    else { saveCart(); updateCartUI(); }
  }

  window.changeQty = changeQty;

  function updateCartUI() {
    const total = saskia.reduce((s, i) => s + i.kopurua, 0);
    cartCount.textContent = total;
    cartCount.classList.toggle('visible', total > 0);

    if (!saskia.length) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p>Saskia hutsik dago</p>
        </div>`;
      cartFooter.style.display = 'none';
      return;
    }

    cartItems.innerHTML = saskia.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.irudia}" alt="${item.izena}" loading="lazy" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.izena}</div>
          <div class="cart-item-cat">${item.kategoria}</div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatPrice(item.prezioa * item.kopurua)}</span>
            <div class="qty-control">
              <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
              <span class="qty-num">${item.kopurua}</span>
              <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Kendu</button>
        </div>
      </div>
    `).join('');

    const totalPrice = saskia.reduce((s, i) => s + i.prezioa * i.kopurua, 0);
    cartTotalEl.textContent = formatPrice(totalPrice);
    cartFooter.style.display = 'block';
  }

  $('checkout-btn').addEventListener('click', () => {
    showToast('🎉 Eskerrik asko! Zure eskaera jasota.');
    saskia = [];
    saveCart();
    updateCartUI();
    closeCart();
  });

  // ─── KATEGORIAK ───────────────────────────────────────────────────────────

  function renderKategoriak() {
    kategoriak.innerHTML = KATEGORIAK.map((k, i) => {
      const kopurua = PRODUKTUAK.filter(p => p.kategoria === k.izena).length;
      return `
        <div class="kategoria-card reveal" style="animation-delay:${i * 0.06}s" data-kat="${k.izena}">
          <div class="kategoria-icon">${k.ikonoa}</div>
          <div class="kategoria-name">${k.izena}</div>
          <div class="kategoria-count">${kopurua} produktu</div>
        </div>`;
    }).join('');

    kategoriak.querySelectorAll('.kategoria-card').forEach(card => {
      card.addEventListener('click', () => {
        const kat = card.dataset.kat;
        filtroAktibo = kat;
        bistaratutako = 12;
        applyFilters();
        document.querySelector('#produktuak').scrollIntoView({ behavior: 'smooth' });
        filterTabsCont.querySelectorAll('.filter-tab').forEach(t => {
          t.classList.toggle('active', t.dataset.filter === kat);
        });
      });
    });
  }

  // ─── FILTER TABS ──────────────────────────────────────────────────────────

  function buildFilterTabs() {
    const cats = ['all', ...new Set(PRODUKTUAK.map(p => p.kategoria))];
    filterTabsCont.innerHTML = cats.map(c => `
      <button class="filter-tab ${c === 'all' ? 'active' : ''}" data-filter="${c}">
        ${c === 'all' ? 'Guztiak' : c}
      </button>`).join('');
    filterTabsCont.querySelectorAll('.filter-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        filterTabsCont.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroAktibo = btn.dataset.filter;
        bistaratutako = 12;
        applyFilters();
      });
    });
  }

  sortSelect.addEventListener('change', e => {
    ordenaAktibo = e.target.value;
    applyFilters();
  });

  function applyFilters() {
    let arr = filtroAktibo === 'all'
      ? [...PRODUKTUAK]
      : PRODUKTUAK.filter(p => p.kategoria === filtroAktibo);

    if (ordenaAktibo === 'price-asc')  arr.sort((a, b) => a.prezioa - b.prezioa);
    if (ordenaAktibo === 'price-desc') arr.sort((a, b) => b.prezioa - a.prezioa);
    if (ordenaAktibo === 'name-asc')   arr.sort((a, b) => a.izena.localeCompare(b.izena));

    filtratutako = arr;
    renderProducts();
  }

  // ─── PRODUCTS ─────────────────────────────────────────────────────────────

  function renderProducts() {
    const slice = filtratutako.slice(0, bistaratutako);
    const hasMore = filtratutako.length > bistaratutako;

    productsGrid.innerHTML = slice.map((p, i) => buildProductCard(p, i)).join('');
    loadMoreBtn.style.display = hasMore ? 'inline-flex' : 'none';
    loadMoreBtn.textContent = `Gehiago ikusi (${filtratutako.length - bistaratutako} gehiago)`;

    productsGrid.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = parseInt(btn.closest('.product-card').dataset.id);
        const prod = PRODUKTUAK.find(p => p.id === id);
        addToCart(prod);
        btn.classList.add('added');
        setTimeout(() => btn.classList.remove('added'), 600);
      });
    });

    productsGrid.querySelectorAll('.product-wishlist').forEach(btn => {
      const id = parseInt(btn.closest('.product-card').dataset.id);
      btn.classList.toggle('active', gogokoak.includes(id));
      btn.addEventListener('click', e => {
        e.stopPropagation();
        toggleGogoko(id, btn);
      });
    });

    productsGrid.querySelectorAll('.product-quick').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = parseInt(btn.closest('.product-card').dataset.id);
        const prod = PRODUKTUAK.find(p => p.id === id);
        openModal(prod);
      });
    });

    productsGrid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const prod = PRODUKTUAK.find(p => p.id === id);
        openModal(prod);
      });
    });

    productsGrid.querySelectorAll('.product-card').forEach((card, i) => {
      card.style.animationDelay = `${i * 0.05}s`;
    });

    animateOnScroll();
  }

  function buildProductCard(p, i) {
    const insignia = p.insignia
      ? `<span class="product-badge badge-${p.insignia === 'berria' ? 'new' : p.insignia === 'eskaintza' ? 'sale' : 'hot'}">${p.insignia === 'berria' ? 'Berria' : p.insignia === 'eskaintza' ? '% Eskaintza' : '🔥 Hot'}</span>`
      : '';
    const stars = buildStars(p.balorazioa);
    const oldPrice = p.prezioa_zaharra ? `<span class="old-price">${formatPrice(p.prezioa_zaharra)}</span>` : '';
    const isFav = gogokoak.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}" style="animation-delay:${i*0.05}s">
        <div class="product-img-wrap">
          <img class="product-img" src="${p.irudia}" alt="${p.izena}" loading="lazy" />
          ${insignia}
          <button class="product-wishlist ${isFav ? 'active' : ''}" aria-label="Gogoko">${isFav ? '❤️' : '🤍'}</button>
          <div class="product-quick">Xehetasunak ikusi →</div>
        </div>
        <div class="product-body">
          <div class="product-category">${p.kategoria}</div>
          <div class="product-name">${p.izena}</div>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-num">${p.balorazioa} (${p.iritziak.toLocaleString()})</span>
          </div>
          <div class="product-footer">
            <div class="product-price">${oldPrice}${formatPrice(p.prezioa)}</div>
            <button class="add-to-cart" aria-label="Saskian sartu">+</button>
          </div>
        </div>
      </article>`;
  }

  loadMoreBtn.addEventListener('click', () => {
    bistaratutako += 8;
    renderProducts();
  });

  // ─── WISHLIST ─────────────────────────────────────────────────────────────
function toggleGogoko(id, btn = null) {
  const index = gogokoak.indexOf(id);

  if (index === -1) {
    gogokoak.push(id);
    showToast("❤️ Gogokoetan gehituta");
  } else {
    gogokoak.splice(index, 1);
    showToast("💔 Gogokoetatik kenduta");
  }

  localStorage.setItem('tekno_gogokoak', JSON.stringify(gogokoak));

  if (btn) btn.classList.toggle('active');

  renderWishlist();
  updateWishlistCount();
}

function updateWishlistCount() {
  const el = document.getElementById('wishlist-count');
  if (!el) return;
  el.textContent = gogokoak.length;
  el.classList.toggle('visible', gogokoak.length > 0);
}

function renderWishlist() {
  const cont = document.getElementById('wishlist-items');
  if (!cont) return;

  if (!gogokoak.length) {
    cont.innerHTML = `<p style="opacity:.6">Ez dago gogokorik</p>`;
    return;
  }

  cont.innerHTML = gogokoak.map(id => {
    const p = PRODUKTUAK.find(x => x.id === id);
    return `
      <div class="wishlist-item">
        <img src="${p.irudia}">
        <div class="wishlist-item-info">
          <div class="wishlist-item-name">${p.izena}</div>
          <div class="wishlist-item-price">${formatPrice(p.prezioa)}</div>
          <button onclick="addToCart(PRODUKTUAK.find(x=>x.id===${p.id}))">Saskira</button>
          <button onclick="toggleGogoko(${p.id})">Kendu</button>
        </div>
      </div>
    `;
  }).join('');
}

document.getElementById('wishlist-btn')?.addEventListener('click', () => {
  document.getElementById('wishlist-sidebar').classList.add('open');
  document.getElementById('wishlist-overlay').classList.add('open');
});

document.getElementById('wishlist-close')?.addEventListener('click', closeWishlist);
document.getElementById('wishlist-overlay')?.addEventListener('click', closeWishlist);

function closeWishlist() {
  document.getElementById('wishlist-sidebar').classList.remove('open');
  document.getElementById('wishlist-overlay').classList.remove('open');
}


  // ─── MODAL ────────────────────────────────────────────────────────────────

  function openModal(prod) {
    const isFav = gogokoak.includes(prod.id);
    const stars = buildStars(prod.balorazioa);
    const oldPrice = prod.prezioa_zaharra
      ? `<span class="modal-old-price">${formatPrice(prod.prezioa_zaharra)}</span>` : '';
    const insignia = prod.insignia
      ? `<span class="product-badge badge-${prod.insignia === 'berria' ? 'new' : 'sale'}" style="display:inline-block;margin-bottom:0.5rem">${prod.insignia === 'berria' ? 'Berria' : '% Eskaintza'}</span>` : '';

    modalBody.innerHTML = `
      <div class="modal-img-wrap">
        <img class="modal-img" src="${prod.irudia}" alt="${prod.izena}" loading="lazy" />
      </div>
      <div class="modal-info">
        ${insignia}
        <div class="modal-cat">${prod.kategoria}</div>
        <h2 class="modal-name">${prod.izena}</h2>
        <div class="modal-rating">
          <span class="stars">${stars}</span>
          <span class="rating-num" style="margin-left:6px">${prod.balorazioa} · ${prod.iritziak.toLocaleString()} iritziak</span>
        </div>
        <p class="modal-desc">${prod.deskribapena}</p>
        <div class="modal-price-row">
          <span class="modal-price">${formatPrice(prod.prezioa)}</span>
          ${oldPrice}
        </div>
        <div class="modal-actions">
          <button class="btn-primary modal-add" id="modal-add-btn">Saskian sartu</button>
          <button class="modal-wish btn-ghost" id="modal-wish-btn">${isFav ? '❤️' : '🤍'}</button>
        </div>
      </div>`;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    $('modal-add-btn').addEventListener('click', () => { addToCart(prod); closeModal(); });
    $('modal-wish-btn').addEventListener('click', () => {
      const btn = $('modal-wish-btn');
      toggleGogoko(prod.id, btn);
      renderProducts();
    });
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ─── COUNTDOWN ────────────────────────────────────────────────────────────

  function startCountdown() {
    const end = new Date();
    end.setHours(end.getHours() + 12, end.getMinutes() + 34, end.getSeconds() + 56);

    function tick() {
      const diff = end - new Date();
      if (diff <= 0) { end.setHours(end.getHours() + 12); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      $('cd-hours').textContent = String(h).padStart(2, '0');
      $('cd-mins').textContent  = String(m).padStart(2, '0');
      $('cd-secs').textContent  = String(s).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  // ─── TOAST ────────────────────────────────────────────────────────────────

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${msg}</span>`;
    toastCont.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('exit');
      toast.addEventListener('animationend', () => toast.remove());
    }, 2800);
  }

  // ─── SCROLL ANIMATIONS ────────────────────────────────────────────────────

  function animateOnScroll() {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => observer.observe(el));
  }

  // ─── BADGE COUNT ANIMATION ────────────────────────────────────────────────

  function animateBadge() {
    let count = 0;
    const target = PRODUKTUAK.length;
    const el = $('badge-count');
    if (!el) return;
    const step = () => {
      count = Math.min(count + 1, target);
      el.textContent = count + '+';
      if (count < target) requestAnimationFrame(step);
    };
    setTimeout(step, 1800);
  }

  // ─── SMOOTH SCROLL NAV ────────────────────────────────────────────────────

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // ─── MAIN INIT ────────────────────────────────────────────────────────────

  function init() {
    renderKategoriak();
    buildFilterTabs();
    applyFilters();
    updateCartUI();
    startCountdown();
    animateBadge();
    animateOnScroll();

    const globalObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => globalObs.observe(el));

    const logoLink = $('logo-link');
    if (logoLink) {
      logoLink.addEventListener('click', e => {
        e.preventDefault();
        showToast('🏴 Ongi etorri TEKNO-ra! Euskal teknologiaren etorkizuna.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

}); // end DOMContentLoaded
// ─── THEME TOGGLE ───────────────────────────────────────────────────────────

const themeBtn = document.getElementById('theme-toggle');

if (themeBtn) {
  // Cargar tema guardado
  const saved = localStorage.getItem('tekno_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  // Cambiar tema al pulsar
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('tekno_theme', next);
  });
}
// ─── WISHLIST ───────────────────────────────────────────────────────────────

function toggleGogoko(id, btn = null) {
  const index = gogokoak.indexOf(id);

  if (index === -1) {
    gogokoak.push(id);
    showToast("❤️ Gogokoetan gehituta");
  } else {
    gogokoak.splice(index, 1);
    showToast("💔 Gogokoetatik kenduta");
  }

  localStorage.setItem('tekno_gogokoak', JSON.stringify(gogokoak));

  if (btn) btn.classList.toggle('active');

  renderWishlist();
  updateWishlistCount();
}

function updateWishlistCount() {
  const count = gogokoak.length;
  const el = document.getElementById('wishlist-count');
  if (!el) return;

  el.textContent = count;
  el.classList.toggle('visible', count > 0);
}

function renderWishlist() {
  const sidebar = document.getElementById('wishlist-items');
  if (!sidebar) return;

  if (!gogokoak.length) {
    sidebar.innerHTML = `
      <div class="cart-empty">
        <p>Ez dago gogokorik</p>
      </div>`;
    return;
  }

  sidebar.innerHTML = gogokoak.map(id => {
    const p = PRODUKTUAK.find(x => x.id === id);
    return `
      <div class="wishlist-item">
        <img src="${p.irudia}" alt="${p.izena}">
        <div class="wishlist-item-info">
          <div class="wishlist-item-name">${p.izena}</div>
          <div class="wishlist-item-price">${formatPrice(p.prezioa)}</div>
          <div class="wishlist-item-actions">
            <button class="wishlist-add-btn" onclick="addToCart(PRODUKTUAK.find(x=>x.id===${p.id}))">Saskira</button>
            <button class="wishlist-remove-btn" onclick="toggleGogoko(${p.id})">Kendu</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// Abrir/cerrar wishlist
document.getElementById('wishlist-btn')?.addEventListener('click', () => {
  document.getElementById('wishlist-sidebar').classList.add('open');
  document.getElementById('wishlist-overlay').classList.add('open');
});

document.getElementById('wishlist-close')?.addEventListener('click', closeWishlist);
document.getElementById('wishlist-overlay')?.addEventListener('click', closeWishlist);

function closeWishlist() {
  document.getElementById('wishlist-sidebar').classList.remove('open');
  document.getElementById('wishlist-overlay').classList.remove('open');
}

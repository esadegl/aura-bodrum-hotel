const EUR_RATE = 38;

const ROOMS = [
  {
    id: 'horizon-suit',
    name: 'Aura Horizon Süit',
    category: 'suite',
    tags: ['all', 'suite', 'sea'],
    badge: 'Panoramik Deniz',
    size: '68 m²',
    capacity: 2,
    bed: 'King Size Organik Keten Yatak',
    priceTRY: 18500,
    image: 'assets/images/suite.jpg',
    shortDesc: 'Doğal traverten zeminler, kesintisiz Ege Denizi manzaralı özel balkon ve açık hava yağmur duşu.',
    fullDesc: 'Üst katlarda konumlanan Aura Horizon Süit, gün doğumundan gün batımına kadar Ege Denizi’nin tüm tonlarını özel terasınıza taşır. El yapımı seramik detaylar, doğal meşe mobilyalar ve tam mahremiyet sunan açık hava dinlenme alanı ile dingin bir konaklama vadeder.',
    amenities: [
      'Özel Deniz Manzaralı Balkon',
      'Mermer Yağmur Duşu & Küvet',
      'Kahve Makinesi & Seçkin Minibar',
      'Ücretsiz Sabah Yogası',
      'Hızlı Fiber Wi-Fi & Akıllı Oda Kontrolü',
      'Açık Büfe Ege Kahvaltısı Dahil'
    ]
  },
  {
    id: 'pool-villa',
    name: 'Özel Havuzlu Yalıkavak Villası',
    category: 'villa',
    tags: ['all', 'villa', 'sea'],
    badge: 'Özel Havuzlu',
    size: '135 m²',
    capacity: 4,
    bed: '2 Yatak Odası · Isıtmalı Özel Havuz',
    priceTRY: 36000,
    image: 'assets/images/villa.jpg',
    shortDesc: 'Zeytin ve begonvillerle çevrili özel dalma havuzu, geniş güneşlenme verandası ve kişisel butler hizmeti.',
    fullDesc: 'Tamamen izole bahçe duvarları ardında, Ege’ye bakan ısıtmalı özel havuzu ve gölgelikli ahşap pergolası ile aileler veya mahremiyet arayan çiftler için tasarlandı. Gün boyu kabana servisi ve öncelikli tekne iskelesi erişimi sunar.',
    amenities: [
      '32 m² Isıtmalı Özel Dalma Havuzu',
      'İki Ayrı En-Suite Yatak Odası',
      'Özel Güneşlenme Verandası & Pergola',
      '7/24 Kişisel Concierge Desteği',
      'İskelede Ücretsiz VIP Kabana',
      'Açık Büfe Ege Kahvaltısı Dahil'
    ]
  },
  {
    id: 'olive-penthouse',
    name: 'Sonsuzluk Teraslı Penthouse Süit',
    category: 'suite',
    tags: ['all', 'suite', 'sea'],
    badge: 'En Çok Tercih Edilen',
    size: '88 m²',
    capacity: 3,
    bed: 'King Yatak + Geniş Lounge Teras',
    priceTRY: 24500,
    image: 'assets/images/hero.jpg',
    shortDesc: 'Ana sonsuzluk havuzu seviyesine doğrudan erişim, panoramik koy manzarası ve geniş şezlong terası.',
    fullDesc: 'Otelin en hakim noktasında yer alan Penthouse Süit, yüksek tavanlı ferah salonu ve Yalıkavak koyuna uzanan geniş yaşam terasıyla öne çıkar. Akşamları özel terasınızda mum ışığında şarap eşliğinde gün batımını izleyebilirsiniz.',
    amenities: [
      '40 m² Panoramik Koy Terası',
      'Sonsuzluk Havuzuna Doğrudan Erişim',
      'Giyinme Odası & Çift Lavabo',
      'Özel Şarap Dolabı Seçkisi',
      'Ücretsiz Spa Termal Alan Kullanımı',
      'Açık Büfe Ege Kahvaltısı Dahil'
    ]
  }
];

const GASTRONOMY_MENUS = {
  breakfast: {
    title: 'Bahçe & Deniz Manzaralı Serpme Ege Kahvaltısı',
    time: 'Her gün 07:30 – 11:30',
    items: [
      'Odun fırınından ekşi mayalı köy ekmeği, sıcak boyoz ve susamlı simit',
      'Kendi bahçemizden erken hasat soğuk sıkım zeytinyağı ve kırma zeytinler',
      'Milas çam balı, manda kaymağı ve ev yapımı Bodrum mandalina reçeli',
      'Trüflü çırpılmış köy yumurtası, enginar kalpli menemen ve ızgara hellim'
    ]
  },
  dinner: {
    title: 'Oliva Teras Akşam Tadım Menüsü',
    time: 'Her gün 19:00 – 23:30',
    items: [
      'Köz patlıcanlı deniz börülcesi, narenciye marineli lagos carpaccio',
      'Odun ateşinde ızgara Ege ahtapotu, fava püresi ve kapari sos',
      'Deniz mahsullü safranlı el yapımı tagliolini veya ağır ateşte kuzu incik',
      'Kavrulmuş bademli sıcak incir tatlısı ve tahinli ev yapımı dondurma'
    ]
  },
  bar: {
    title: 'İskele Sunset Bar & Şarap Mahzeni',
    time: 'Her gün 16:00 – 01:00',
    items: [
      'Bodrum mandalinası, biberiye ve beyaz çay infüzyonlu imza kokteyller',
      'Urla ve Kapadokya butik bağlarından seçilmiş 90+ etiketlik kav',
      'Gün batımında canlı akustik caz ve ambient vinyl seçkileri',
      'İskele kenarında sıcak deniz ürünleri tapas tabakları'
    ]
  }
};

const state = {
  currency: 'TRY',
  filter: 'all',
  menuTab: 'breakfast',
  selectedRoomId: ROOMS[0].id
};

// Yardımcı Format Fonksiyonları
function formatPrice(amountTRY) {
  const value = state.currency === 'TRY'
    ? Math.round(amountTRY)
    : Math.round(amountTRY / EUR_RATE);

  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: state.currency,
    maximumFractionDigits: 0
  }).format(value);
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function calculateNights(checkInStr, checkOutStr) {
  if (!checkInStr || !checkOutStr) return 1;
  const start = new Date(checkInStr);
  const end = new Date(checkOutStr);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}

// Odaları Listele
function renderRooms() {
  const grid = document.getElementById('roomsGrid');
  if (!grid) return;

  const filtered = ROOMS.filter((room) => room.tags.includes(state.filter));
  grid.innerHTML = filtered.map((room) => `
    <article class="room-card">
      <div class="room-media">
        <img src="${room.image}" alt="${room.name}" loading="lazy">
        <span class="room-badge">${room.badge}</span>
      </div>
      <div class="room-body">
        <div class="room-specs">${room.size} · Maks. ${room.capacity} Misafir</div>
        <h3>${room.name}</h3>
        <p>${room.shortDesc}</p>
        <div class="room-amenities-pills">
          ${room.amenities.slice(0, 3).map((item) => `<span>${item}</span>`).join('')}
        </div>
        <div class="room-footer">
          <div class="room-price">
            <strong>${formatPrice(room.priceTRY)}</strong>
            <span>gecelik / kahvaltı dahil</span>
          </div>
          <div class="room-actions">
            <button type="button" class="btn btn-outline btn-sm view-room-btn" data-room-id="${room.id}">İncele</button>
            <button type="button" class="btn btn-primary btn-sm reserve-room-btn" data-room-id="${room.id}">Seç</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// Gastronomi Sekmesi
function renderMenuPanel() {
  const panel = document.getElementById('menuPanel');
  const data = GASTRONOMY_MENUS[state.menuTab];
  if (!panel || !data) return;

  panel.innerHTML = `
    <h3 class="menu-panel-title">${data.title}</h3>
    <span class="menu-panel-time">${data.time}</span>
    <ul class="menu-items">
      ${data.items.map((item) => `<li>${item}</li>`).join('')}
    </ul>
  `;
}

// Para Birimi Güncelleme
function updateCurrencyUI() {
  document.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.currency === state.currency);
  });

  document.querySelectorAll('.addon-price').forEach((el) => {
    const tryVal = Number(el.dataset.try || 0);
    el.textContent = `+${formatPrice(tryVal)}`;
  });

  populateRoomSelect();
  renderRooms();
  updateBookingSummary();
}

// Oda Detay Modalı
function openRoomModal(roomId) {
  const room = ROOMS.find((r) => r.id === roomId);
  const modal = document.getElementById('roomModal');
  const content = document.getElementById('roomModalContent');
  if (!room || !modal || !content) return;

  content.innerHTML = `
    <div class="room-modal-grid">
      <img src="${room.image}" alt="${room.name}" class="room-modal-img">
      <div>
        <p class="section-tag">${room.badge} · ${room.size}</p>
        <h2 id="roomModalTitle">${room.name}</h2>
        <p class="section-desc">${room.fullDesc}</p>
        <ul class="room-modal-features">
          ${room.amenities.map((item) => `<li>&#10003; ${item}</li>`).join('')}
        </ul>
        <div class="room-footer">
          <div class="room-price">
            <strong>${formatPrice(room.priceTRY)}</strong>
            <span>gecelik · ${room.bed}</span>
          </div>
          <button type="button" class="btn btn-accent" id="modalReserveBtn" data-room-id="${room.id}">
            Bu Odayı Ayırt
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('modalReserveBtn')?.addEventListener('click', () => {
    closeModal(modal);
    openBookingModal({ roomId: room.id });
  });

  openModal(modal);
}

// Rezervasyon Modalı & Hesaplama
function populateRoomSelect() {
  const select = document.getElementById('bookRoomSelect');
  if (!select) return;
  const prev = select.value || state.selectedRoomId;
  select.innerHTML = ROOMS.map(
    (room) => `<option value="${room.id}">${room.name} (${formatPrice(room.priceTRY)} / gece)</option>`
  ).join('');
  if (ROOMS.some((r) => r.id === prev)) {
    select.value = prev;
  }
}

function updateBookingSummary() {
  const roomSelect = document.getElementById('bookRoomSelect');
  const checkInEl = document.getElementById('bookCheckIn');
  const checkOutEl = document.getElementById('bookCheckOut');
  const guestsEl = document.getElementById('bookGuests');
  const previewEl = document.getElementById('summaryRoomPreview');
  const breakdownEl = document.getElementById('summaryBreakdown');
  const totalEl = document.getElementById('summaryTotalPrice');

  if (!roomSelect || !previewEl || !breakdownEl || !totalEl) return;

  const room = ROOMS.find((r) => r.id === roomSelect.value) || ROOMS[0];
  const nights = calculateNights(checkInEl.value, checkOutEl.value);
  const roomTotalTRY = room.priceTRY * nights;

  let addonsTotalTRY = 0;
  const selectedAddons = [];
  document.querySelectorAll('#fullBookingForm input[name="addon"]:checked').forEach((cb) => {
    const price = Number(cb.dataset.priceTry || 0);
    addonsTotalTRY += price;
    selectedAddons.push({
      label: cb.closest('label')?.querySelector('span')?.textContent || 'Ek Hizmet',
      priceTRY: price
    });
  });

  previewEl.innerHTML = `
    <img src="${room.image}" alt="${room.name}">
    <div>
      <strong>${room.name}</strong>
      <div class="meta-note">${nights} Gece · ${guestsEl.value} Misafir</div>
    </div>
  `;

  let rowsHTML = `
    <div class="summary-row">
      <span>${nights} gece konaklama (${formatPrice(room.priceTRY)}/gece)</span>
      <span>${formatPrice(roomTotalTRY)}</span>
    </div>
    <div class="summary-row">
      <span>Açık Büfe Ege Kahvaltısı</span>
      <span>Dahil</span>
    </div>
  `;

  selectedAddons.forEach((addon) => {
    rowsHTML += `
      <div class="summary-row">
        <span>${addon.label}</span>
        <span>${formatPrice(addon.priceTRY)}</span>
      </div>
    `;
  });

  breakdownEl.innerHTML = rowsHTML;
  totalEl.textContent = formatPrice(roomTotalTRY + addonsTotalTRY);
}

function openBookingModal(options = {}) {
  const modal = document.getElementById('bookingModal');
  const formContainer = document.getElementById('bookingFormContainer');
  const successContainer = document.getElementById('bookingSuccessContainer');
  if (!modal || !formContainer || !successContainer) return;

  formContainer.hidden = false;
  successContainer.hidden = true;

  if (options.roomId) {
    state.selectedRoomId = options.roomId;
  }
  populateRoomSelect();
  document.getElementById('bookRoomSelect').value = state.selectedRoomId;

  if (options.checkIn) document.getElementById('bookCheckIn').value = options.checkIn;
  if (options.checkOut) document.getElementById('bookCheckOut').value = options.checkOut;
  if (options.guests) document.getElementById('bookGuests').value = options.guests;

  if (options.addon) {
    document.querySelectorAll('#fullBookingForm input[name="addon"]').forEach((cb) => {
      if (cb.value === options.addon) cb.checked = true;
    });
  }

  updateBookingSummary();
  openModal(modal);
}

function openModal(modal) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Tarih Varsayılanları & Senkronizasyon
function initDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkoutDefault = new Date(tomorrow);
  checkoutDefault.setDate(checkoutDefault.getDate() + 3);

  const minStr = toISODate(new Date());
  const inStr = toISODate(tomorrow);
  const outStr = toISODate(checkoutDefault);

  const pairs = [
    ['quickCheckIn', 'quickCheckOut'],
    ['bookCheckIn', 'bookCheckOut']
  ];

  pairs.forEach(([inId, outId]) => {
    const inEl = document.getElementById(inId);
    const outEl = document.getElementById(outId);
    if (!inEl || !outEl) return;

    inEl.min = minStr;
    inEl.value = inStr;
    outEl.min = inStr;
    outEl.value = outStr;

    inEl.addEventListener('change', () => {
      const nextDay = new Date(inEl.value);
      nextDay.setDate(nextDay.getDate() + 1);
      const nextStr = toISODate(nextDay);
      outEl.min = nextStr;
      if (!outEl.value || outEl.value <= inEl.value) {
        outEl.value = nextStr;
      }
      updateBookingSummary();
    });

    outEl.addEventListener('change', updateBookingSummary);
  });
}

// Başlatma
document.addEventListener('DOMContentLoaded', () => {
  initDates();
  renderRooms();
  renderMenuPanel();
  updateCurrencyUI();

  // Header scroll efekti
  const header = document.getElementById('siteHeader');
  const syncHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 40);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // Mobil menü
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileDrawer?.querySelectorAll('a, button.open-booking-btn').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Para birimi butonları
  document.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currency = btn.dataset.currency;
      updateCurrencyUI();
    });
  });

  // Oda filtreleme sekmeleri
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.filter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRooms();
    });
  });

  // Oda kartı aksiyonları (event delegation)
  document.getElementById('roomsGrid')?.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('.view-room-btn');
    const reserveBtn = e.target.closest('.reserve-room-btn');
    if (viewBtn) {
      openRoomModal(viewBtn.dataset.roomId);
    } else if (reserveBtn) {
      openBookingModal({ roomId: reserveBtn.dataset.roomId });
    }
  });

  // Gastronomi sekmeleri
  document.querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.menuTab = tab.dataset.menu;
      document.querySelectorAll('.menu-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderMenuPanel();
    });
  });

  // Rezervasyon modal tetikleyicileri
  document.querySelectorAll('.open-booking-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingModal({ addon: btn.dataset.preselectAddon });
    });
  });

  // Hızlı rezervasyon çubuğu
  document.getElementById('quickBookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = document.getElementById('quickCategory').value;
    const checkIn = document.getElementById('quickCheckIn').value;
    const checkOut = document.getElementById('quickCheckOut').value;
    const guests = document.getElementById('quickGuests').value;

    const match = ROOMS.find((r) => category === 'all' || r.category === category) || ROOMS[0];
    openBookingModal({
      roomId: match.id,
      checkIn,
      checkOut,
      guests
    });
  });

  // Rezervasyon formu canlı güncelleme & gönderme
  ['bookRoomSelect', 'bookGuests'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', updateBookingSummary);
  });

  document.querySelectorAll('#fullBookingForm input[name="addon"]').forEach((cb) => {
    cb.addEventListener('change', updateBookingSummary);
  });

  document.getElementById('fullBookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName').value.trim();
    const room = ROOMS.find((r) => r.id === document.getElementById('bookRoomSelect').value) || ROOMS[0];
    const checkIn = document.getElementById('bookCheckIn').value;
    const checkOut = document.getElementById('bookCheckOut').value;
    const nights = calculateNights(checkIn, checkOut);
    const refCode = `AUR-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    document.getElementById('bookingRefCode').textContent = refCode;
    document.getElementById('bookingSuccessText').textContent =
      `Sayın ${name}, ${room.name} için ${nights} gecelik (${checkIn} – ${checkOut}) ön rezervasyon talebiniz oluşturuldu. Konfirmasyon detayları e-posta adresinize iletilmiştir.`;

    document.getElementById('bookingFormContainer').hidden = true;
    document.getElementById('bookingSuccessContainer').hidden = false;
  });

  // Modal kapatma
  const roomModal = document.getElementById('roomModal');
  const bookingModal = document.getElementById('bookingModal');

  document.getElementById('closeRoomModal')?.addEventListener('click', () => closeModal(roomModal));
  document.getElementById('closeBookingModal')?.addEventListener('click', () => closeModal(bookingModal));
  document.getElementById('doneBookingBtn')?.addEventListener('click', () => closeModal(bookingModal));

  [roomModal, bookingModal].forEach((modal) => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [roomModal, bookingModal].forEach((modal) => {
        if (modal?.classList.contains('open')) closeModal(modal);
      });
    }
  });

  // İletişim ve Bülten formları
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    e.target.reset();
    showToast(`Teşekkürler ${name}, concierge ekibimiz en kısa sürede sizinle iletişime geçecek.`);
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Aura Bodrum bültenine kaydınız başarıyla alındı.');
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
});

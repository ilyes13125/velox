// ===== 1. HORLOGE À L'HEURE RÉELLE =====
const handHour = document.getElementById('hand-hour');
const handMinute = document.getElementById('hand-minute');
const handSecond = document.getElementById('hand-second');

function updateClock() {
  const now = new Date();
  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours() % 12;

  handSecond.style.setProperty('--r', (s * 6) + 'deg');
  handMinute.style.setProperty('--r', (m * 6 + s * 0.1) + 'deg');
  handHour.style.setProperty('--r', (h * 30 + m * 0.5) + 'deg');
}

updateClock();
setInterval(updateClock, 1000);


// ===== 2. CHOIX DE LA COULEUR =====
// 👉 Ici tu mets tes photos et tes liens Stripe pour chaque couleur
const products = {
  negro: {
    photo: 'images/reloj-negro.jpg',
    stripe: 'https://buy.stripe.com/test_00w8wPguHdyC7Sj7qo1ck00'
  },
  plata: {
    photo: 'images/reloj-plata.jpg',
    stripe: 'https://buy.stripe.com/test_00w8wPguHdyC7Sj7qo1ck00'
  }
};

const colorButtons = document.querySelectorAll('.color-btn');
const colorName = document.getElementById('color-name');
const productPhoto = document.getElementById('product-photo');
const buyBtn = document.getElementById('buy-btn');

colorButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // On enlève la sélection de tous les boutons
    colorButtons.forEach(function (b) { b.classList.remove('active'); });
    // On sélectionne celui qui a été cliqué
    btn.classList.add('active');

    const color = btn.dataset.color;
    colorName.textContent = btn.dataset.name;
    productPhoto.style.display = '';
    productPhoto.src = products[color].photo;
    buyBtn.href = products[color].stripe;
  });
});

// Lien d'achat de départ (couleur noire)
buyBtn.href = products.negro.stripe;


// ===== 3. MODE NUIT =====
const nightBtn = document.getElementById('night-btn');
const hero = document.querySelector('.hero');

nightBtn.addEventListener('click', function () {
  hero.classList.toggle('night');

  if (hero.classList.contains('night')) {
    nightBtn.textContent = '☀️ Volver al modo día';
  } else {
    nightBtn.textContent = '🌙 Ver en modo noche';
  }
});


// ===== 4. ANIMATIONS AU DÉFILEMENT =====
const revealElements = document.querySelectorAll('.trust-bar, .section-title, .feature, .product, .faq');

revealElements.forEach(function (el) {
  el.classList.add('reveal');
});

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(function (el) {
  observer.observe(el);
});


// ===== 5. ZOOM PHOTO PRODUIT =====
const zoomBox = document.querySelector('.product-img');

function setZoomOrigin(clientX, clientY) {
  const rect = zoomBox.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * 100;
  const y = ((clientY - rect.top) / rect.height) * 100;
  productPhoto.style.transformOrigin = x + '% ' + y + '%';
}

// --- Ordinateur : la souris ---
zoomBox.addEventListener('mousemove', function (e) {
  setZoomOrigin(e.clientX, e.clientY);
});
zoomBox.addEventListener('mouseenter', function () {
  zoomBox.classList.add('zoomed');
});
zoomBox.addEventListener('mouseleave', function () {
  zoomBox.classList.remove('zoomed');
});

// --- Téléphone : le doigt ---
let touchMoved = false;

zoomBox.addEventListener('touchstart', function (e) {
  touchMoved = false;
  if (zoomBox.classList.contains('zoomed')) {
    setZoomOrigin(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

zoomBox.addEventListener('touchmove', function (e) {
  touchMoved = true;
  // Si c'est zoomé : on se déplace dans la photo au lieu de faire défiler la page
  if (zoomBox.classList.contains('zoomed')) {
    e.preventDefault();
    setZoomOrigin(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: false });

zoomBox.addEventListener('touchend', function (e) {
  // Un simple appui (sans glisser) = zoomer ou dézoomer
  if (!touchMoved) {
    const t = e.changedTouches[0];
    setZoomOrigin(t.clientX, t.clientY);
    zoomBox.classList.toggle('zoomed');
  }
  e.preventDefault(); // évite que le téléphone simule aussi la souris
});


// ===== 6. QUANTITÉ =====
const PRICE = 29.90;
let qty = 1;
const qtyValue = document.getElementById('qty-value');

function updateQty() {
  qtyValue.textContent = qty;
  const total = (PRICE * qty).toFixed(2).replace('.', ',');
  buyBtn.textContent = 'Comprar ahora · ' + total + ' €';
}

document.getElementById('qty-minus').addEventListener('click', function () {
  if (qty > 1) { qty--; updateQty(); }
});

document.getElementById('qty-plus').addEventListener('click', function () {
  if (qty < 10) { qty++; updateQty(); }
});
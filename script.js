/* =========================================================
   Kulsa Cafe – script.js
   Features: mobile nav, filterable menu, form validation,
   confirmation message, WhatsApp link, footer year.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Config ---------- */
  var WHATSAPP_NUMBER = '919166601974'; // +91 91666 01974 (country code + number, no symbols)

  /* ---------- Menu data (indicative items & prices, ₹40–₹150) ----------
     Images are Unsplash URLs. If one fails to load, a styled fallback
     (gradient + item name) is shown automatically, so nothing looks broken. */
  var MENU_ITEMS = [
    // Tea & Beverages
    { name: 'Masala Chai', cat: 'beverages', price: 40, desc: 'Strong, spiced milk tea served hot.', img: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=70' },
    { name: 'Kulhad Special Tea', cat: 'beverages', price: 50, desc: 'Cardamom tea in a traditional clay kulhad.', img: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=600&q=70' },
    { name: 'Cold Coffee', cat: 'beverages', price: 80, desc: 'Chilled, creamy and lightly sweet.', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=70' },
    { name: 'Fresh Lemonade', cat: 'beverages', price: 50, desc: 'Fresh lime, mint and a pinch of black salt.', img: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=600&q=70' },

    // Shakes
    { name: 'Chocolate Shake', cat: 'shakes', price: 90, desc: 'Thick chocolate milkshake.', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=70' },
    { name: 'Oreo Shake', cat: 'shakes', price: 110, desc: 'Cookies-and-cream blended shake.', img: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=70' },
    { name: 'Mango Shake', cat: 'shakes', price: 100, desc: 'Seasonal mango blended with chilled milk.', img: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=70' },
    { name: 'Banana Shake', cat: 'shakes', price: 80, desc: 'Simple, filling and refreshing.', img: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=70' },

    // Pizza
    { name: 'Margherita Pizza', cat: 'pizza', price: 120, desc: 'Classic cheese and tomato sauce.', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=70' },
    { name: 'Veggie Delight Pizza', cat: 'pizza', price: 150, desc: 'Onion, capsicum, corn and loaded cheese.', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=70' },
    { name: 'Paneer Tikka Pizza', cat: 'pizza', price: 150, desc: 'Spiced paneer chunks with onion and capsicum.', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=70' },

    // Fast & Street Food
    { name: 'Veg Burger', cat: 'fast', price: 60, desc: 'Crispy veg patty with sauces and salad.', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=70' },
    { name: 'Veg Sandwich', cat: 'fast', price: 60, desc: 'Grilled sandwich with fresh veggies and cheese.', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=70' },
    { name: 'French Fries', cat: 'fast', price: 70, desc: 'Crispy, salted and tossed in peri-peri.', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=70' },
    { name: 'Veg Momos', cat: 'fast', price: 70, desc: 'Steamed veg dumplings with spicy chutney.', img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=70' },
    { name: 'Samosa Chaat', cat: 'fast', price: 50, desc: 'Crushed samosa with chutneys, curd and sev.', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=70' }
  ];

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* =========================================================
     1. Mobile navigation (hamburger)
     ========================================================= */
  var hamburger = $('#hamburger');
  var navLinks = $('#navLinks');

  function closeNav() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after tapping any link
  $all('a', navLinks).forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* =========================================================
     2. Menu rendering + category filter
     ========================================================= */
  var menuGrid = $('#menuGrid');

  function buildCard(item) {
    var card = document.createElement('article');
    card.className = 'menu-card';
    card.setAttribute('data-cat', item.cat);

    var imgWrap = document.createElement('div');
    imgWrap.className = 'menu-img';

    // Fallback label sits behind the image; visible if the image fails
    var fallback = document.createElement('div');
    fallback.className = 'img-fallback';
    fallback.textContent = item.name;
    imgWrap.appendChild(fallback);

    var img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    img.loading = 'lazy';
    img.addEventListener('error', function () { img.remove(); }); // reveals gradient fallback
    imgWrap.appendChild(img);

    var dot = document.createElement('span');
    dot.className = 'veg-dot';
    dot.title = 'Vegetarian';
    imgWrap.appendChild(dot);

    var body = document.createElement('div');
    body.className = 'menu-body';
    body.innerHTML =
      '<h3></h3><p></p>' +
      '<div class="menu-meta"><span class="price">₹' + item.price + '</span>' +
      '<span class="tag-veg">100% Veg</span></div>';
    body.querySelector('h3').textContent = item.name;
    body.querySelector('p').textContent = item.desc;

    card.appendChild(imgWrap);
    card.appendChild(body);
    return card;
  }

  function renderMenu(filter) {
    menuGrid.innerHTML = '';
    MENU_ITEMS
      .filter(function (item) { return filter === 'all' || item.cat === filter; })
      .forEach(function (item) { menuGrid.appendChild(buildCard(item)); });
  }

  $all('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      $all('.tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderMenu(tab.getAttribute('data-filter'));
    });
  });

  renderMenu('all');

  /* =========================================================
     3. Order / inquiry form
     ========================================================= */
  var form = $('#orderForm');
  var confirmation = $('#confirmation');
  var addressGroup = $('#addressGroup');

  // Show the address field only for Delivery
  $all('input[name="mode"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      var isDelivery = $('input[name="mode"]:checked').value === 'Delivery';
      addressGroup.classList.toggle('hidden', !isDelivery);
      if (!isDelivery) clearError('address');
    });
  });

  // Digits only in the phone field
  $('#phone').addEventListener('input', function () {
    this.value = this.value.replace(/[^\d]/g, '').slice(0, 10);
  });

  function setError(id, msg) {
    $('#' + id + 'Error').textContent = msg;
    $('#' + id).closest('.form-group').classList.add('invalid');
  }
  function clearError(id) {
    $('#' + id + 'Error').textContent = '';
    $('#' + id).closest('.form-group').classList.remove('invalid');
  }

  function validate() {
    var ok = true;
    var name = $('#name').value.trim();
    var phone = $('#phone').value.trim();
    var details = $('#details').value.trim();
    var mode = $('input[name="mode"]:checked').value;
    var address = $('#address').value.trim();

    ['name', 'phone', 'details', 'address'].forEach(clearError);

    if (name.length < 2) { setError('name', 'Please enter your name (at least 2 characters).'); ok = false; }
    // Indian mobile numbers: 10 digits starting with 6-9
    if (!/^[6-9]\d{9}$/.test(phone)) { setError('phone', 'Enter a valid 10-digit Indian mobile number.'); ok = false; }
    if (mode === 'Delivery' && address.length < 5) { setError('address', 'Please enter your delivery address.'); ok = false; }
    if (details.length < 5) { setError('details', 'Please describe your order or inquiry (at least 5 characters).'); ok = false; }

    return ok;
  }

  // Clear an error as soon as the user edits that field
  ['name', 'phone', 'details', 'address'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { clearError(id); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstInvalid = $('.form-group.invalid input, .form-group.invalid textarea', form);
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var name = $('#name').value.trim();
    var phone = $('#phone').value.trim();
    var details = $('#details').value.trim();
    var mode = $('input[name="mode"]:checked').value;
    var address = $('#address').value.trim();

    // Pre-filled WhatsApp message
    var lines = [
      'Hello Kulsa Cafe! I would like to place a ' + mode.toLowerCase() + ' order / inquiry.',
      '',
      'Name: ' + name,
      'Phone: +91 ' + phone,
      'Type: ' + mode
    ];
    if (mode === 'Delivery') lines.push('Address: ' + address);
    lines.push('Details: ' + details);

    $('#whatsappBtn').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

    $('#confName').textContent = name;
    $('#confText').textContent =
      'Your ' + mode.toLowerCase() + ' inquiry is ready. We will reach you on +91 ' + phone + ' once it is received.';

    form.classList.add('hidden');
    confirmation.classList.remove('hidden');
    confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('#newInquiry').addEventListener('click', function () {
    form.reset();
    addressGroup.classList.add('hidden');
    confirmation.classList.add('hidden');
    form.classList.remove('hidden');
    $('#name').focus();
  });

  /* =========================================================
     4. Footer year
     ========================================================= */
  $('#year').textContent = new Date().getFullYear();
})();

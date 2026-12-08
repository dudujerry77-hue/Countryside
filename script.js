

/* ===== CONFIG: replace everything here for a real client ===== */
var CONFIG = {
  name: "Countryside Event & Catering",
  eyebrow: "Catering · Small chops · Cakes · Events",
  title: "Good food for your home and your events.",
  text: "Small chops, rice meals, food trays, cakes and full event catering in Kaduna, Kano and Abuja. Pick what you want, add it to the cart and send your order to us on WhatsApp.",
  phone: "0708 829 7954",
  email: "countrysideeventkd@gmail.com",
  whatsapp: "2347088297954",
  address: "Kaduna, and we also serve Kano and Abuja",
  hours: "Open daily. Book events early.",
  fine: "Preview menu. Meals and prices are examples and will be replaced with Countryside's own.",
  currency: "₦",
  cats: [
    { id: "chops", title: "Small chops", days: "Available daily" },
    { id: "meals", title: "Rice meals", days: "Available daily" },
    { id: "trays", title: "Trays and gifts", days: "Order a day ahead" },
    { id: "cakes", title: "Cakes and pastries", days: "Order 2 days ahead" }
  ],
  menu: [
    { id: "c1", cat: "chops", name: "Small chops pack", desc: "Puff-puff, samosa, spring rolls and peppered chicken, packed neatly.", price: 3000, img: "" },
    { id: "c2", cat: "chops", name: "Small chops tray", desc: "A full tray of small chops for parties, offices and visits.", price: 15000, img: "" },
    { id: "m1", cat: "meals", name: "Jollof rice and chicken", desc: "Smoky party jollof with fried chicken, plantain and salad.", price: 3500, img: "" },
    { id: "m2", cat: "meals", name: "Fried rice and turkey", desc: "Fried rice with turkey, coleslaw and fried plantain.", price: 4000, img: "" },
    { id: "m3", cat: "meals", name: "Party pack", desc: "Jollof and fried rice with chicken, small chops and a drink.", price: 5000, img: "" },
    { id: "t1", cat: "trays", name: "Food tray", desc: "A beautiful food tray for birthdays, gifts and special visits.", price: 25000, img: "" },
    { id: "t2", cat: "trays", name: "Surprise delivery", desc: "Food, cake and a gift delivered to someone special.", price: 30000, img: "" },
    { id: "k1", cat: "cakes", name: "Celebration cake", desc: "A birthday or celebration cake in your colours and theme.", price: 15000, img: "" },
    { id: "k2", cat: "cakes", name: "Pastries box", desc: "Meat pies, doughnuts and sweet treats in one box.", price: 6000, img: "" },
    { id: "k3", cat: "cakes", name: "Parfait cup", desc: "Layered yoghurt parfait with fruit and granola.", price: 2500, img: "" }
  ]
};
/* ===== end CONFIG ===== */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return CONFIG.currency + Number(n).toLocaleString("en-NG"); };
  var byId = {};
  CONFIG.menu.forEach(function (m) { byId[m.id] = m; });
  var catById = {};
  CONFIG.cats.forEach(function (c) { catById[c.id] = c; });

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("countryside-cart") || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!byId[k] || !(cart[k] > 0)) delete cart[k]; });
  function save() { try { localStorage.setItem("countryside-cart", JSON.stringify(cart)); } catch (e) {} }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var bowl = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h38a19 19 0 0 1-38 0z"/><path d="M17 40h14"/><path d="M18 14c0-3 3-3 3-6M26 14c0-3 3-3 3-6"/></svg>';
  function thumb(m) { return m.img ? '<img src="' + esc(m.img) + '" alt="' + esc(m.name) + '" loading="lazy">' : bowl; }

  /* static text */
  document.title = CONFIG.name;
  $("brandName").textContent = CONFIG.name;
  $("heroEyebrow").textContent = CONFIG.eyebrow;
  $("heroTitle").textContent = CONFIG.title;
  $("heroText").textContent = CONFIG.text;
  $("fAddr").textContent = CONFIG.address;
  $("fHours").textContent = CONFIG.hours;
  $("fPhone").textContent = "Call or WhatsApp: " + CONFIG.phone;
  $("fEmail").textContent = CONFIG.email;
  $("fFine").textContent = "© " + new Date().getFullYear() + " " + CONFIG.name + ". " + CONFIG.fine;


  /* menu: every item, no dropdown */
  function renderMenu() {
    $("menu").innerHTML = '<div class="grid">' + CONFIG.menu.map(function (m) {
      return '<button type="button" class="card" data-id="' + m.id + '"><div class="thumb">' + thumb(m) + '</div><div class="card-body"><span class="kind">' + esc(catById[m.cat].title) + '</span><h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p><span class="price">' + money(m.price) + '</span></div></button>';
    }).join("") + '</div>';
  }
  renderMenu();


  /* hero slider */
  (function () {
    var imgs = document.querySelectorAll("#slides img"), dots = $("dots"), i = 0, timer;
    for (var k = 0; k < imgs.length; k++) dots.insertAdjacentHTML("beforeend", '<button type="button" aria-label="Photo ' + (k + 1) + '"></button>');
    var ds = dots.querySelectorAll("button");
    function show(n) { imgs[i].classList.remove("on"); ds[i].classList.remove("on"); i = (n + imgs.length) % imgs.length; imgs[i].classList.add("on"); ds[i].classList.add("on"); }
    function start() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 4000); }
    ds.forEach(function (d, k) { d.onclick = function () { show(k); start(); }; });
    ds[0].classList.add("on"); start();
  })();

  /* item dialog */
  var cur = null, q = 1;
  var itemDlg = $("item"), cartDlg = $("cart");
  function setQty(n) { q = Math.max(1, Math.min(50, n)); $("iQty").textContent = q; $("iAdd").textContent = "Add to cart · " + money(cur.price * q); }
  function openItem(id) {
    cur = byId[id];
    $("iThumb").innerHTML = thumb(cur);
    $("iTag").textContent = catById[cur.cat].title + " · " + catById[cur.cat].days;
    $("iName").textContent = cur.name;
    $("iDesc").textContent = cur.desc;
    $("iPrice").textContent = money(cur.price);
    setQty(1);
    itemDlg.showModal();
  }
  $("menu").addEventListener("click", function (e) {
    var b = e.target.closest(".card");
    if (b) openItem(b.getAttribute("data-id"));
  });
  $("iMinus").onclick = function () { setQty(q - 1); };
  $("iPlus").onclick = function () { setQty(q + 1); };
  $("iAdd").onclick = function () {
    cart[cur.id] = (cart[cur.id] || 0) + q;
    save(); render(); itemDlg.close();
    toast(q + " × " + cur.name + " added");
  };

  /* cart */
  function lines() { return Object.keys(cart).map(function (id) { return { m: byId[id], n: cart[id] }; }); }
  function totalAmt() { return lines().reduce(function (s, l) { return s + l.m.price * l.n; }, 0); }
  function orderText() {
    var ls = lines();
    return "Hello " + CONFIG.name + ", I would like to order:\n" +
      ls.map(function (l) { return "- " + l.n + " x " + l.m.name + " (" + money(l.m.price * l.n) + ")"; }).join("\n") +
      "\nTotal: " + money(totalAmt());
  }
  function render() {
    var ls = lines(), count = ls.reduce(function (s, l) { return s + l.n; }, 0);
    var c = $("count"); c.textContent = count; c.setAttribute("data-zero", count ? "false" : "true");
    $("lines").innerHTML = ls.length ? ls.map(function (l) {
      return '<li class="line" data-id="' + l.m.id + '"><div class="lthumb">' + thumb(l.m) + '</div><div class="linfo"><b>' + esc(l.m.name) + '</b><div class="sub">' + money(l.m.price) + ' each</div></div><div class="amt">' + money(l.m.price * l.n) + '</div>' +
        '<div class="qty"><button type="button" data-act="dec" aria-label="Fewer ' + esc(l.m.name) + '">&minus;</button><output>' + l.n + '</output><button type="button" data-act="inc" aria-label="More ' + esc(l.m.name) + '">+</button></div>' +
        '<button type="button" class="rm" data-act="rm">Remove</button></li>';
    }).join("") : '<li class="empty">Your cart is empty. Pick a meal from the menu to start.</li>';
    $("total").textContent = money(totalAmt());
    var has = ls.length > 0;
    var send = $("send");
    send.disabled = !has; send.style.opacity = has ? "" : ".45";
  }
  $("lines").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]"); if (!b) return;
    var id = b.closest(".line").getAttribute("data-id"), a = b.getAttribute("data-act");
    if (a === "inc") cart[id] = Math.min(50, cart[id] + 1);
    if (a === "dec") { cart[id] -= 1; if (cart[id] <= 0) delete cart[id]; }
    if (a === "rm") delete cart[id];
    save(); render();
  });
  /* checkout form: name + shipping address, then WhatsApp */
  var coDlg = $("checkout");
  $("send").onclick = function () {
    if (!lines().length) return;
    var n = lines().reduce(function (t, l) { return t + l.n; }, 0);
    $("coSum").textContent = n + (n === 1 ? " item" : " items") + " · Total " + money(totalAmt());
    $("coErr").hidden = true;
    coDlg.showModal();
    $("coName").focus();
  };
  $("coForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("coName").value.trim(), addr = $("coAddr").value.trim();
    if (!name || !addr) { $("coErr").hidden = false; return; }
    var text = orderText() + "\n\nName: " + name + "\nShipping address: " + addr;
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    coDlg.close(); cartDlg.close();
    toast("Opening WhatsApp to send your order");
  });
  [$("coName"), $("coAddr")].forEach(function (el) { el.addEventListener("input", function () { $("coErr").hidden = true; }); });
  function openCart() { render(); cartDlg.showModal(); }
  $("openCart").onclick = openCart; $("heroCart").onclick = openCart;

  /* shared dialog behaviour: close button, backdrop click */
  [itemDlg, cartDlg, coDlg].forEach(function (d) {
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
  });

  var tt;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  render();
})();
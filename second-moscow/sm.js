/* Вторая Москва в Second Life: тема, вкладки, фильтр публикаций, подсветка раздела. Без зависимостей. */
(function () {
  var root = document.documentElement;
  var KEY = "lab-theme";
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function scheme() {
    var t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return mq && mq.matches ? "dark" : "light";
  }
  function paintSwitch() {
    var s = scheme();
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === s));
    });
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(function (m) { /* цвет адресной строки задаётся media-запросами; при явном выборе подменяем */
      if (root.getAttribute("data-theme")) m.setAttribute("content", s === "dark" ? "#1d1e21" : "#c9d3e2");
    });
  }
  document.querySelectorAll("[data-set-theme]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-set-theme");
      root.setAttribute("data-theme", t);
      try { localStorage.setItem(KEY, t); } catch (e) {}
      paintSwitch();
    });
  });
  if (mq) (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(paintSwitch);
  paintSwitch();

  /* вкладки */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function pick(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t, false); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") n = tabs[0];
        else if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); pick(n, true); }
      });
    });
  });

  /* фильтр публикаций */
  var q = document.getElementById("inv-q");
  var items = Array.prototype.slice.call(document.querySelectorAll(".inv__item"));
  var folders = Array.prototype.slice.call(document.querySelectorAll(".inv__folder"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var count = document.getElementById("inv-count");
  var empty = document.getElementById("inv-empty");
  var cat = "all";
  function apply() {
    var text = (q ? q.value : "").trim().toLowerCase();
    var shown = 0;
    items.forEach(function (it) {
      var ok = (cat === "all" || it.getAttribute("data-cat") === cat) && (!text || it.getAttribute("data-q").indexOf(text) >= 0);
      it.hidden = !ok;
      if (ok) shown++;
    });
    folders.forEach(function (f) {
      var any = f.querySelector(".inv__item:not([hidden])");
      f.hidden = !any;
      var em = f.querySelector("summary em");
      if (em) em.textContent = f.querySelectorAll(".inv__item:not([hidden])").length;
      if (any && (text || cat !== "all")) f.open = true;
    });
    if (count) count.textContent = shown === items.length ? "Показано все: " + shown : "Показано " + shown + " из " + items.length;
    if (empty) empty.hidden = shown !== 0;
  }
  if (q) q.addEventListener("input", apply);
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      cat = c.getAttribute("data-cat");
      chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
      apply();
    });
  });
  apply();

  /* подсветка текущего раздела в меню и на панели */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var ids = [];
  links.forEach(function (a) { var id = a.getAttribute("data-nav"); if (ids.indexOf(id) < 0) ids.push(id); });
  var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function spy() {
    var y = window.scrollY + (parseInt(getComputedStyle(root).getPropertyValue("--lab-bar-h"), 10) || 56) + 90;
    var cur = sections[0] ? sections[0].id : "";
    sections.forEach(function (s) { if (s.getBoundingClientRect().top + window.scrollY <= y) cur = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4 && sections.length) cur = sections[sections.length - 1].id;
    links.forEach(function (a) {
      if (a.getAttribute("data-nav") === cur && cur !== "top") a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  var tick = false;
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(function () { spy(); tick = false; }); } }, { passive: true });
  window.addEventListener("resize", spy);
  spy();
})();

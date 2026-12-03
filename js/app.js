/* The Long Game: routing and interactions. No dependencies. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };

  function money(n) {
    var neg = n < 0; n = Math.abs(n);
    var s;
    if (n >= 1e9) s = "$" + (n / 1e9).toFixed(2) + " billion";
    else if (n >= 1e7) s = "$" + (n / 1e6).toFixed(1) + " million";
    else if (n >= 1e6) s = "$" + (n / 1e6).toFixed(2) + " million";
    else s = "$" + Math.round(n).toLocaleString("en-US");
    return (neg ? "minus " : "") + s;
  }
  function short(n) {
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(1) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
    if (n >= 1e3) return "$" + Math.round(n / 1e3) + "k";
    return "$" + Math.round(n);
  }

  /* ================= Router ================= */
  var views = $$(".view");
  var names = views.map(function (v) { return v.dataset.view; });
  var current = null;

  function route() {
    var h = location.hash || "#/home";
    var open = document.getElementById("qSheet");
    if (open.open) open.close();
    if (h.indexOf("#/") !== 0) { if (!current) show("home", true); return; }
    var parts = h.slice(2).split("/");
    var name = names.indexOf(parts[0]) >= 0 ? parts[0] : "home";
    show(name);
    if (name === "library" && parts[1]) openQuote(parts[1]);
    if (name === "question") drawQuestion(parts[1]);
    if ((name === "story" || name === "adventures") && parts[1]) {
      var target = document.getElementById((name === "story" ? "s-" : "a-") + parts[1]);
      if (target) jump(target, 110);
    }
  }
  function jump(el, offset) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "auto" }); }
  function show(name, keepScroll) {
    if (menu.open) menu.close();
    if (current === name) { if (!keepScroll) window.scrollTo(0, 0); return; }
    current = name;
    views.forEach(function (v) { v.hidden = v.dataset.view !== name; });
    var v = views[names.indexOf(name)];
    document.title = name === "home" ? v.dataset.title : v.dataset.title + " | The Long Game";
    if (!keepScroll) window.scrollTo(0, 0);
    if (inits[name]) { inits[name](); inits[name] = null; }
  }

  /* ================= Menu ================= */
  var menu = $("#menu");
  $("#menuBtn").addEventListener("click", function () { menu.showModal(); });
  $("#menuClose").addEventListener("click", function () { menu.close(); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.close(); }); });

  /* ================= Quote sheet ================= */
  var sheet = $("#qSheet");
  var quoteById = {};
  LG.quotes.forEach(function (q) { quoteById[q.id] = q; });
  var byline = function (q) { return q.who + (q.year ? ", " + q.year : ""); };

  function openSheet(html) {
    $("#qSheetBody").innerHTML = html;
    $$("#qSheetBody a").forEach(function (a) { a.addEventListener("click", function () { sheet.close(); }); });
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
  }
  function openQuote(id) {
    var q = quoteById[id];
    if (!q) return;
    openSheet('<p class="eyebrow">A verified quotation</p><p class="big" id="qSheetText">' + esc(q.text) + "</p>" +
      '<p class="by">' + esc(q.who) + "</p>" +
      '<p class="src">' + esc(q.source) + "</p>" +
      "<dl><dt>Where and when</dt><dd>" + esc(q.context) + "</dd>" +
      "<dt>What he meant &middot; our reading</dt><dd>" + esc(q.principle) + "</dd></dl>" +
      '<a class="btn" href="#/' + q.link.to + '">' + esc(q.link.label) + "</a>");
  }
  $("#qClose").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });

  $$("[data-quote]").forEach(function (el) {
    var q = quoteById[el.dataset.quote];
    if (!q) return;
    el.innerHTML = '<button class="qcard" type="button"><p>' + esc(q.text) + "</p><span>" + esc(byline(q)) + " &middot; Where it comes from</span></button>";
    el.firstChild.addEventListener("click", function () { openQuote(q.id); });
  });
  function quoteCard(id) {
    var q = quoteById[id];
    return q ? '<button class="qcard inline" type="button" data-q="' + q.id + '"><p>' + esc(q.text) + "</p><span>" + esc(byline(q)) + " &middot; Where it comes from</span></button>" : "";
  }
  function wireQuotes(root) { $$("[data-q]", root).forEach(function (b) { b.addEventListener("click", function () { openQuote(b.dataset.q); }); }); }
  function figure(im, year) {
    var src = commons(im.file);
    var pic = im.zoom ? '<div class="ch-img zoom" role="img" aria-label="' + esc(im.alt) + '" style="background-image:url(&quot;' + src + '&quot;)"></div>'
      : '<img class="ch-img' + (im.chart ? " chart" : "") + '" loading="lazy" alt="' + esc(im.alt) + '" src="' + src + '"' + (im.pos ? ' style="object-position:' + im.pos + '"' : "") + ">";
    return '<figure class="ch-fig">' + pic + '<span class="ch-year">' + esc(year) + "</span></figure>";
  }
  function rail(el, labels, prefix) {
    el.innerHTML = labels.map(function (l, i) { return '<button type="button" data-i="' + i + '">' + esc(l) + "</button>"; }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (b) jump(document.getElementById(prefix + b.dataset.i), 104);
    });
  }

  /* ================= Home ================= */
  var commons = function (file, w) { return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file.replace(/ /g, "_")) + "?width=" + (w || 960); };
  var dayIndex = Math.floor(Date.now() / 86400000) % LG.questions.length;
  (function home() {
    var el = $("#heroPhoto"), img = new Image();
    img.onload = function () { el.classList.add("on"); };
    img.src = LG.photos.munger.src;
    $("#stagePhoto").style.backgroundImage = 'url("' + LG.photos.together.src + '")';
    var q = LG.questions[dayIndex];
    $("#qdayText").textContent = q.q;
    $(".qday").setAttribute("href", "#/question/" + q.id);
  })();

  var inits = {};

  /* ================= Compounding ================= */
  inits.compounding = function () {
    var yEl = $("#cYears"), rEl = $("#cRate"), start = 10000;
    function update(animate) {
      var N = +yEl.value, rate = +rEl.value / 100, v = start, vals = [start];
      for (var y = 1; y <= N; y++) { v *= 1 + rate; vals.push(v); }
      var fin = vals[N];
      $("#cY").textContent = N; $("#cAgeL").textContent = N; $("#cR").textContent = (+rEl.value) + "%";
      $("#cFinal").textContent = money(fin);
      $("#cSplit").textContent = "Nothing added. Nothing taken out. Time did the rest.";
      var W = 340, H = 200, px = function (i) { return i / N * W; }, py = function (x) { return H - x / fin * (H - 18); };
      var pts = vals.map(function (x, i) { return px(i).toFixed(1) + "," + py(x).toFixed(1); });
      var marks = [2.5e4, 5e4, 1e5, 2.5e5, 5e5, 1e6, 2e6, 5e6, 1e7, 2e7].filter(function (m) { return m > start && m < fin * 0.93; }).slice(-3), ms = "";
      marks.forEach(function (m, k) {
        var i = 0; while (vals[i] < m) i++;
        ms += '<g class="ms" style="animation-delay:' + (0.5 + k * 0.25) + 's"><circle cx="' + px(i).toFixed(1) + '" cy="' + py(vals[i]).toFixed(1) + '" r="4" fill="#f4eee1" stroke="#a5523a" stroke-width="2"/><text x="' + (px(i) - 8).toFixed(1) + '" y="' + (py(vals[i]) - 4).toFixed(1) + '" text-anchor="end">' + short(m) + " in year " + i + "</text></g>";
      });
      $("#cChart").innerHTML = '<svg class="' + (animate ? "draw" : "") + '" viewBox="0 0 ' + W + " " + (H + 22) + '" role="img" aria-label="Growth of $10,000 over ' + N + ' years">' +
        '<path class="ar" d="M0,' + H + " L" + pts.join(" L") + " L" + W + "," + H + ' Z" fill="#2c4536" fill-opacity="0.16"/>' +
        '<path class="ln" pathLength="1" d="M' + pts.join(" L") + '" fill="none" stroke="#2c4536" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' + ms +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/>' +
        '<text x="0" y="' + (H + 16) + '">Today</text><text x="' + W / 2 + '" y="' + (H + 16) + '" text-anchor="middle">Year ' + Math.round(N / 2) + '</text><text x="' + W + '" y="' + (H + 16) + '" text-anchor="end">Year ' + N + "</text></svg>";

      var R = 62, sr = Math.max(R * Math.sqrt(start / fin), 3), lineY = function (x) { return 60 + 0.344 * (x - 10); };
      var scx = 24 + sr * 0.9, art = $("#snowArt");
      if (!art.firstChild) art.innerHTML = '<svg viewBox="0 0 340 180" role="img" aria-label="A small snowball and the large one it becomes"><line x1="10" y1="60" x2="330" y2="170" stroke="#26221c" stroke-width="1"/><circle id="sbS" fill="#c59a3f"/><circle id="sbB" fill="#fffdf7" stroke="#2c4536" stroke-width="1.5" cx="245" cy="' + (lineY(245) - R / 0.9457).toFixed(1) + '" r="' + R + '"/></svg>';
      var s = $("#sbS"); s.setAttribute("r", sr.toFixed(1)); s.setAttribute("cx", scx.toFixed(1)); s.setAttribute("cy", (lineY(scx) - sr / 0.9457).toFixed(1));
      $("#snowLine").textContent = "It set off as " + money(start) + " and arrived as " + money(fin) + ", " + (fin / start).toFixed(1) + " times the size.";
      var half = 0; while (vals[half] < fin / 2) half++;
      $("#halfLine").textContent = "Half of the final sum arrived in the last " + (N - half) + " of the " + N + " years. That is why the early years feel like nothing is happening.";
    }
    [yEl, rEl].forEach(function (el) {
      el.addEventListener("input", function () { update(false); });
      el.addEventListener("change", function () { update(true); });
    });
    update(true);
  };

  /* ================= Human nature ================= */
  inits.thinking = function () {
    var box = $("#nature");
    box.innerHTML = LG.nature.map(function (n) {
      var q = n.quote && quoteById[n.quote];
      return '<details class="nat"><summary><span><b>' + esc(n.model) + "</b><i>" + esc(n.line) + "</i></span></summary>" +
        '<p class="scn">' + esc(n.scenario) + '</p><p class="resp">' + esc(n.insight) + "</p>" +
        '<div class="model"><p class="eyebrow">The idea &middot; our reading</p><p>' + esc(n.idea) + "</p>" +
        (q ? '<button type="button" data-q="' + q.id + '">In their words: ' + esc(q.who.split(",")[0]) + "</button>" : "") + "</div></details>";
    }).join("");
    wireQuotes(box);
  };

  /* ================= Their Story ================= */
  var ordinals = ["One", "Two", "Three", "Four", "Five"];
  inits.story = function () {
    rail($("#storyRail"), LG.story.map(function (p) { return p.part; }), "part");
    var body = $("#storyBody");
    body.innerHTML = LG.story.map(function (p, i) {
      return '<section class="part" id="part' + i + '"><header class="part-head wrap"><p class="eyebrow">Part ' + ordinals[i] + " &middot; " + esc(p.years) + "</p><h2>" + esc(p.part) + '</h2><p class="setting">' + esc(p.intro) + "</p></header>" +
        p.chapters.map(function (c) {
          return '<article class="chapter" id="s-' + c.id + '">' + figure(c.img, c.year) + '<div class="wrap"><h3 class="ch-title">' + esc(c.title) + "</h3>" +
            c.text.map(function (t) { return '<p class="what">' + esc(t) + "</p>"; }).join("") +
            (c.aside ? '<p class="aside"><span>An observation</span>' + esc(c.aside) + "</p>" : "") +
            (c.quote ? quoteCard(c.quote) : "") +
            '<div class="ch-q"><p class="eyebrow">Worth noticing &middot; our reading</p><p>' + esc(c.lesson) + '</p></div><p class="credit">' + esc(c.img.credit) + "</p></div></article>";
        }).join("") + "</section>";
    }).join("");
    wireQuotes(body);
  };

  /* ================= The Business Adventures ================= */
  inits.adventures = function () {
    rail($("#advRail"), LG.adventures.map(function (a) { return a.company; }), "adv");
    var body = $("#advBody");
    body.innerHTML = LG.adventures.map(function (a, i) {
      var row = function (k, v) { return "<dt>" + k + "</dt><dd>" + esc(v) + "</dd>"; };
      return '<article class="chapter adv" id="a-' + a.id + '"><span id="adv' + i + '"></span>' + figure(a.img, a.year) + '<div class="wrap"><p class="ch-no">' + esc(a.company) + '</p><h2>' + esc(a.title) + "</h2><dl>" +
        row("The story", a.story) + row("The decision", a.decision) + row("The business lesson &middot; our reading", a.lesson) + row("The lesson today", a.today) + "</dl>" +
        quoteCard(a.quote) + '<p class="credit">' + esc(a.img.credit) + "</p></div></article>";
    }).join("");
    wireQuotes(body);
  };

  /* ================= The Art of Thinking ================= */
  inits.ideas = function () {
    $("#ideaList").innerHTML = LG.ideas.map(function (d) {
      return '<li><a href="#/' + d.view + '"><span class="t">' + esc(d.name) + '</span><span class="d">' + esc(d.line) + '</span><span class="l">' + esc(d.learned) + "</span></a></li>";
    }).join("");
  };

  /* ================= Archive ================= */
  function archiveItems() {
    var seen = {}, out = [];
    var add = function (o) { if (!seen[o.img.file]) { seen[o.img.file] = 1; out.push(o); } };
    LG.story.forEach(function (p) { p.chapters.forEach(function (c) { add({ at: c.at || parseInt(c.year, 10), year: c.year, title: c.title, img: c.img, caption: c.text[0], to: "story/" + c.id, label: "Read the story" }); }); });
    LG.adventures.forEach(function (a) { add({ at: parseInt(a.year, 10), year: a.year, title: a.company + ": " + a.title.charAt(0).toLowerCase() + a.title.slice(1), img: a.img, caption: a.story, to: "adventures/" + a.id, label: "Read the adventure" }); });
    LG.archiveExtra.forEach(function (x) { add({ at: parseInt(x.year, 10), year: x.year, title: x.title, img: x.img, caption: x.caption, to: x.link.to, label: x.link.label }); });
    return out.sort(function (a, b) { return a.at - b.at; });
  }
  inits.archive = function () {
    var items = archiveItems(), chips = $("#arChips"), box = $("#gallery"), tag = "all";
    var tags = [["all", "Everything"], ["warren", "Warren"], ["charlie", "Charlie"], ["together", "Together"], ["company", "The companies"], ["crisis", "The crises"]];
    chips.innerHTML = tags.map(function (t) { return '<button type="button" data-t="' + t[0] + '" aria-pressed="' + (t[0] === "all") + '">' + t[1] + "</button>"; }).join("");
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      tag = b.dataset.t; $$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw();
    });
    function draw() {
      var groups = {}, order = [];
      items.forEach(function (it, i) {
        if (tag !== "all" && it.img.tags.indexOf(tag) < 0) return;
        var d = it.at < 1900 ? "Before their time" : "The " + Math.floor(it.at / 10) * 10 + "s";
        if (!groups[d]) { groups[d] = []; order.push(d); }
        groups[d].push(i);
      });
      box.innerHTML = order.map(function (d) {
        return '<section class="decade view"><h2 class="wrap">' + d + '</h2><div class="gallery">' + groups[d].map(function (i) {
          var it = items[i], im = it.img;
          return '<button type="button" class="tile" data-i="' + i + '">' + (im.zoom ? '<span class="tile-img zoom" style="background-image:url(&quot;' + commons(im.file, 640) + '&quot;)"></span>'
            : '<img class="tile-img' + (im.chart ? " chart" : "") + '" loading="lazy" alt="' + esc(im.alt) + '" src="' + commons(im.file, 640) + '"' + (im.pos ? ' style="object-position:' + im.pos + '"' : "") + ">") +
            '<span class="tile-y">' + esc(it.year) + '</span><span class="tile-t">' + esc(it.title) + "</span></button>";
        }).join("") + "</div></section>";
      }).join("");
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".tile"); if (!b) return;
      var it = items[+b.dataset.i], im = it.img;
      openSheet((im.zoom ? '<div class="sheet-img ch-img zoom" role="img" aria-label="' + esc(im.alt) + '" style="background-image:url(&quot;' + commons(im.file) + '&quot;)"></div>'
        : '<img class="sheet-img' + (im.chart ? " chart" : "") + '" alt="' + esc(im.alt) + '" src="' + commons(im.file) + '">') +
        '<p class="credit">' + esc(im.credit) + '</p><p class="eyebrow sheet-y">' + esc(it.year) + '</p><p class="big" id="qSheetText">' + esc(it.title) + "</p>" +
        '<p class="sheet-cap">' + esc(it.caption) + '</p><a class="btn" href="#/' + it.to + '">' + esc(it.label) + "</a>");
    });
    draw();
  };

  /* ================= A Question Worth Thinking About ================= */
  function drawQuestion(id) {
    var Q = LG.questions, i = Q.map(function (q) { return q.id; }).indexOf(id);
    if (i < 0) i = dayIndex;
    var q = Q[i], next = Q[(i + 1) % Q.length], body = $("#qwBody");
    body.innerHTML = '<div class="qw view"><p class="eyebrow">A question worth thinking about' + (i === dayIndex ? " &middot; Today" : "") + "</p><h1>" + esc(q.q) + '</h1><p class="quiet">There is no right answer to pick. Sit with it for a moment first.</p>' +
      '<details class="qw-read"><summary>One way to look at it &middot; our reading</summary><div class="model"><h3>' + esc(q.principle) + "</h3><p>" + esc(q.deeper) + '</p></div><p><a class="text-link" href="#/' + q.link.to + '">' + esc(q.link.label) + "</a></p></details>" +
      '<div class="qw-nav"><a class="btn ghost" href="#/question/' + next.id + '">Another question</a><button class="btn ghost" type="button" id="qwShare">Share this one</button></div></div>';
    $("#qwShare").addEventListener("click", function () {
      var btn = this, url = location.origin + location.pathname + "#/question/" + q.id;
      var copied = function () { btn.textContent = "Link copied"; setTimeout(function () { btn.textContent = "Share this one"; }, 2200); };
      if (navigator.share) navigator.share({ title: "A question worth thinking about", text: q.q, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(q.q + " " + url).then(copied, function () {});
      else { btn.textContent = url; }
    });
    window.scrollTo(0, 0);
  }

  /* ================= Library ================= */
  inits.library = function () {
    var list = $("#qList"), chips = $("#qChips"), search = $("#qSearch"), cat = "All";
    chips.innerHTML = ["All"].concat(LG.categories).map(function (c) { return '<button type="button" aria-pressed="' + (c === "All") + '">' + c + "</button>"; }).join("");
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      cat = b.textContent; $$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw();
    });
    search.addEventListener("input", draw);
    list.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) openQuote(b.dataset.id); });
    function draw() {
      var term = search.value.trim().toLowerCase();
      var hits = LG.quotes.filter(function (q) {
        if (cat !== "All" && q.cats.indexOf(cat) < 0) return false;
        return !term || (q.text + " " + q.who + " " + q.source + " " + q.cats.join(" ") + " " + q.principle).toLowerCase().indexOf(term) >= 0;
      });
      $("#qCount").textContent = hits.length + (hits.length === 1 ? " quotation" : " quotations");
      list.innerHTML = hits.length ? hits.map(function (q) {
        return '<li><button type="button" data-id="' + q.id + '"><span class="qt">' + esc(q.text) + '</span><span class="qw"><b>' + esc(byline(q)) + "</b> &middot; " + esc(q.cats.join(", ")) + "</span></button></li>";
      }).join("") : '<li class="empty">Nothing matches. To borrow five words from Charlie: I have nothing to add.</li>';
    }
    draw();
  };

  /* ================= Lighter side ================= */
  inits.lighter = function () {
    $("#museum").innerHTML = LG.museum.map(function (m) {
      return '<article class="plaque"><p class="no">' + esc(m.no) + "</p><h2>" + esc(m.title) + '</h2><p class="yr">' + esc(m.year) + "</p><p>" + esc(m.text) + '</p><p class="les">' + esc(m.lesson) + "</p></article>";
    }).join("");
  };

  /* ================= About ================= */
  inits.about = function () {
    var seen = {}, items = Object.keys(LG.photos).map(function (k) { return { credit: LG.photos[k].credit, page: LG.photos[k].page }; });
    archiveItems().forEach(function (h) { items.push({ credit: h.img.credit, page: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(h.img.file.replace(/ /g, "_")) }); });
    $("#credits").innerHTML = items.filter(function (p) { if (seen[p.page]) return false; seen[p.page] = 1; return true; }).map(function (p) {
      return "<li>" + esc(p.credit) + ' <a href="' + p.page + '" rel="noopener">View the original</a></li>';
    }).join("");
  };

  window.addEventListener("hashchange", route);
  route();
})();

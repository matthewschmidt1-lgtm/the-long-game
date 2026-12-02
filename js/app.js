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
  var millions = function (n) { return "$" + Math.round(n) + " million"; };
  var round5 = function (n) { return Math.round(n / 5) * 5; };
  var pct1 = function (r) { return (r * 100).toFixed(1).replace(/\.0$/, "") + "%"; };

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
      "<dt>The lesson &middot; our reading</dt><dd>" + esc(q.principle) + "</dd>" +
      "<dt>Something to try</dt><dd>" + esc(q.today) + "</dd></dl>" +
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

  /* ================= Small helpers ================= */
  function bars(arr, color, neg) {
    var W = 150, H = 70, n = arr.length, max = Math.max.apply(null, arr.concat([0])), min = Math.min.apply(null, arr.concat([0]));
    var span = (max - min) || 1, zero = H * (max / span), bw = W / n;
    var out = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    arr.forEach(function (v, i) {
      var h = Math.max(Math.abs(v) / span * H, 1.5);
      out += '<rect x="' + (i * bw + 1.5).toFixed(1) + '" y="' + (v >= 0 ? zero - h : zero).toFixed(1) + '" width="' + (bw - 3).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="1.5" fill="' + (v >= 0 ? color : neg) + '"/>';
    });
    if (min < 0) out += '<line x1="0" x2="' + W + '" y1="' + zero.toFixed(1) + '" y2="' + zero.toFixed(1) + '" stroke="#26221c" stroke-width="0.6"/>';
    return out + "</svg>";
  }
  function clues(list, prefix) {
    return list.map(function (k, j) {
      return '<div class="clue"><button type="button" aria-expanded="false" aria-controls="' + prefix + j + '">' + esc(k.q) + '</button><div id="' + prefix + j + '"><p>' + esc(k.a) + "</p></div></div>";
    }).join("");
  }
  function wireClues(root) {
    $$(".clue button", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") === "true";
        b.setAttribute("aria-expanded", !open);
        b.nextElementSibling.classList.toggle("open", !open);
      });
    });
  }
  /* Present value of ten years of cash plus a modest forever after. Rates in percent. */
  function worth(E0, gr, rt) {
    gr /= 100; rt /= 100;
    var sum = 0, e = E0;
    for (var t = 1; t <= 10; t++) { e *= 1 + gr; sum += e / Math.pow(1 + rt, t); }
    return sum + e * 1.025 / (rt - 0.025) / Math.pow(1 + rt, 10);
  }
  /* Yearly return from paying `price`, collecting ten years of cash, then selling at `mult` times cash. */
  function yearly(price, E0, g, mult) {
    var lo = -0.9, hi = 1, f = function (r) {
      var v = -price, e = E0;
      for (var t = 1; t <= 10; t++) { e *= 1 + g; v += e / Math.pow(1 + r, t); }
      return v + e * mult / Math.pow(1 + r, 10);
    };
    for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  var inits = {};

  /* ================= 01 The Corner Bakery ================= */
  inits.business = function () {
    var B = LG.bakery, box = $("#dossier"), stage = 0, metric = 0, seen = {}, further = false, offer = B.asking, result = null;
    var titles = ["The business", "The numbers", "The moat", "The people", "The decision"];
    var intros = [
      "Start with what any customer could tell you.",
      "Now the economics. One number at a time.",
      "High profits attract imitators. Here are its defenses. Open each one.",
      "A good business can still be run badly. Meet the owner.",
      ""
    ];
    var mid = worth(B.cash, 4, 9), lo = worth(B.cash, 2, 10), hi = worth(B.cash, 6, 8);

    function body() {
      if (stage === 0) return clues(B.business, "bz");
      if (stage === 1) {
        var m = B.metrics[metric];
        return '<div class="chips in-panel" role="group" aria-label="Choose a number">' + B.metrics.map(function (x, i) { return '<button type="button" data-m="' + i + '" aria-pressed="' + (i === metric) + '">' + esc(x.k) + "</button>"; }).join("") + "</div>" +
          '<div class="metric view"><span class="readout-l">' + esc(m.k) + ', latest year</span><span class="readout-v">' + esc(m.now) + '</span><div class="metric-chart">' + bars(m.data, m.k === "Debt" ? "#a5523a" : "#2c4536", "#a5523a") + '<p class="axis"><span>8 years ago</span><span>Last year</span></p></div><p>' + esc(m.note) + "</p></div>";
      }
      if (stage === 2) {
        var all = B.moat.every(function (_, i) { return seen["m" + i]; });
        return '<div class="moat">' + B.moat.map(function (x, i) {
          var open = seen["m" + i], pips = "";
          for (var p = 1; p <= 3; p++) pips += '<i class="' + (p <= x.level ? "on" : "") + '"></i>';
          return '<button type="button" class="moat-row' + (open ? " open" : "") + '" data-i="' + i + '" aria-expanded="' + !!open + '"><span class="moat-k">' + esc(x.k) + "</span>" +
            (open ? '<span class="pips" aria-hidden="true">' + pips + '</span><span class="moat-l">' + B.levels[x.level] + '</span><span class="moat-a">' + esc(x.a) + "</span>" : '<span class="moat-l quiet">Open</span>') + "</button>";
        }).join("") + "</div>" + '<p class="note">' + esc(B.threat) + "</p>" + (all ? '<div class="verdict view"><strong>Our reading</strong>' + esc(B.moatVerdict) + "</div>" : "");
      }
      if (stage === 3) return clues(B.management, "mg");
      // the decision
      var max = 200, pos = function (x) { return Math.min(x / max * 100, 100) + "%"; };
      var h = '<p class="ask-big">The family is asking ' + millions(B.asking) + ".</p>" +
        '<p class="scn-q">Would you buy this entire business?</p>' +
        '<p>An estimate, not a fact: if its cash grows 4% a year and you require 9% a year on your money, the bakery is worth roughly <b>' + millions(mid) + "</b>. Be a little pessimistic and it is " + millions(lo) + ". A little optimistic, " + millions(hi) + ".</p>" +
        '<div class="meter" aria-hidden="true"><div class="track"></div><div class="band-v" style="left:' + pos(lo) + ";width:" + ((hi - lo) / max * 100) + '%"></div><div class="mid" style="left:' + pos(mid) + '"></div><div class="price" style="left:' + pos(offer) + '"></div><span class="lab p" style="left:clamp(40px,' + pos(offer) + ',calc(100% - 40px))">Your offer</span><span class="lab v" style="left:' + pos(mid) + '">Estimated value</span></div>' +
        '<label class="slider"><span>Your offer <b id="bzO">' + millions(offer) + '</b></span><input type="range" id="bzOffer" min="70" max="170" step="5" value="' + offer + '"></label>' +
        '<div class="choices"><button type="button" class="choice solid" id="bzGo">Make this offer</button><button type="button" class="choice" id="bzWalk">Walk away</button></div>' +
        (further ? '<p class="note view">' + esc(B.further) + "</p>" : '<button type="button" class="linkbtn block" id="bzMore">Investigate further first</button>');
      if (result) h += '<div class="verdict view ' + result.cls + '"><strong>' + result.title + "</strong>" + result.text + "</div>" +
        (result.end ? '<a class="btn wide" href="#/value">What is it really worth?</a><p class="fineprint">The outcomes assume ten years of ownership, then a sale at 15 times cash if things go well and 11 times if they do not. All of it is invented, like the bakery.</p>' : "");
      return h;
    }

    function draw(scroll) {
      box.innerHTML = '<div class="panel dossier"><p class="step">A dossier &middot; invented company</p><h2>' + esc(B.name) + '</h2><p class="kind">' + esc(B.tag) + "</p>" +
        '<div class="dots">' + titles.map(function (_, i) { return '<i class="' + (i <= stage ? "on" : "") + '"></i>'; }).join("") + "</div>" +
        '<p class="num">' + titles[stage] + "</p>" + (intros[stage] ? '<p class="intro">' + intros[stage] + "</p>" : "") +
        '<div class="stage">' + body() + "</div>" +
        '<div class="stage-nav">' + (stage > 0 ? '<button type="button" class="btn ghost" id="bzBack">Back</button>' : "<span></span>") +
        (stage < 4 ? '<button type="button" class="btn" id="bzNext">' + (stage === 3 ? "Decide" : "Continue") + "</button>" : "") + "</div></div>";
      wireClues(box);
      var on = function (sel, fn) { var el = $(sel, box); if (el) el.addEventListener("click", fn); };
      on("#bzBack", function () { stage--; draw(true); });
      on("#bzNext", function () { stage++; draw(true); });
      $$("[data-m]", box).forEach(function (b) { b.addEventListener("click", function () { metric = +b.dataset.m; draw(); }); });
      $$(".moat-row", box).forEach(function (b) { b.addEventListener("click", function () { seen["m" + b.dataset.i] = true; draw(); }); });
      on("#bzMore", function () { further = true; draw(); });
      var sl = $("#bzOffer", box);
      if (sl) sl.addEventListener("input", function () {
        offer = +sl.value; $("#bzO").textContent = millions(offer);
        var p = Math.min(offer / 200 * 100, 100) + "%";
        $(".meter .price", box).style.left = p; $(".meter .lab.p", box).style.left = "clamp(40px," + p + ",calc(100% - 40px))";
      });
      on("#bzGo", function () { result = decide(); draw(); });
      on("#bzWalk", function () {
        result = { cls: "", end: true, title: "You pass.", text: "It cost you an afternoon. At " + millions(B.asking) + " the bakery was priced as the wonderful business it is, with little left over for the buyer. There will be other bakeries, and other prices. Walking away is always allowed." };
        draw();
      });
      if (scroll) window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 70 });
    }

    function decide() {
      if (offer < B.reserve) return { cls: "warn", title: "The family declines.", text: "They are in no hurry, and they know what they have. Wonderful businesses rarely sell at bargain prices. The discipline is in not chasing. Raise your offer, or walk away." };
      var good = yearly(offer, B.cash, 0.04, 15), poor = yearly(offer, B.cash, 0, 11);
      var rows = '<span class="out"><span>If the next ten years go as hoped</span><b>about ' + pct1(good) + ' a year</b></span><span class="out"><span>If the coffee chain keeps coming and growth stops</span><b>about ' + pct1(poor) + " a year</b></span>";
      if (offer > B.asking) return { cls: "bad", end: true, title: "Accepted, with surprising speed.", text: "You offered more than they asked." + rows + "A wonderful business, and a poor purchase. The bakery did not change. Only your price did." };
      if (offer > mid) return { cls: "warn", end: true, title: "Accepted. You own a wonderful business, at a full price.", text: rows + "Look at the second line. You paid for things to go well, so there is little protecting you if they do not." };
      return { cls: "good", end: true, title: "Accepted. A wonderful business at a sensible price.", text: rows + "Look at the second line. The lower price is what protects you when things disappoint. That gap has a name: the margin of safety." };
    }
    draw();
  };

  /* ================= 02 Value ================= */
  inits.value = function () {
    var g = $("#vGrowth"), r = $("#vRate"), p = $("#vPrice"), meter = $("#vMeter"), tiers = $("#vTiers"), E0 = LG.bakery.cash, last = {};
    meter.innerHTML = '<div class="track"></div><div class="band-v"></div><div class="mid"></div><div class="price"></div><span class="lab p">Price</span><span class="lab v">Your estimate</span>';
    function update(fromTier) {
      var gr = +g.value, rt = +r.value;
      var mid = worth(E0, gr, rt), lo = worth(E0, gr - 2, rt + 1), hi = worth(E0, gr + 2, rt - 1);
      last = { lo: round5(lo * 0.95), mid: round5(mid), hi: round5(hi * 1.15) };
      p.max = Math.max(320, last.hi + 20);
      if (fromTier) p.value = last[fromTier];
      else $$("button", tiers).forEach(function (b) { b.setAttribute("aria-selected", false); });
      var price = +p.value, max = +p.max, pct = function (x) { return Math.min(x / max * 100, 100) + "%"; };
      $("#vG").textContent = gr + "%"; $("#vR").textContent = rt + "%"; $("#vP").textContent = millions(price);
      $("#vEst").textContent = "About " + millions(mid);
      $("#vRange").textContent = "Somewhere between " + millions(lo) + " and " + millions(hi) + ", depending on how wrong you are.";

      // ten years of cash, and what each year is worth today
      var W = 340, H = 120, bw = W / 10, top = E0 * Math.pow(1.1, 10), e = E0, out = "";
      for (var t = 1; t <= 10; t++) {
        e *= 1 + gr / 100;
        var h1 = e / top * H, h2 = e / Math.pow(1 + rt / 100, t) / top * H, x = ((t - 1) * bw + 3).toFixed(1), w = (bw - 6).toFixed(1);
        out += '<rect x="' + x + '" y="' + (H - h1).toFixed(1) + '" width="' + w + '" height="' + h1.toFixed(1) + '" rx="2" fill="#e3cf9c"/><rect x="' + x + '" y="' + (H - h2).toFixed(1) + '" width="' + w + '" height="' + h2.toFixed(1) + '" rx="2" fill="#2c4536"/>';
      }
      $("#vCash").innerHTML = '<svg viewBox="0 0 ' + W + " " + (H + 20) + '" role="img" aria-label="Ten years of projected cash and its value today">' + out +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/><text x="0" y="' + (H + 15) + '">Next year</text><text x="' + W + '" y="' + (H + 15) + '" text-anchor="end">Year 10: $' + e.toFixed(1) + "M</text></svg>";

      $(".band-v", meter).style.left = pct(lo); $(".band-v", meter).style.width = ((Math.min(hi, max) - lo) / max * 100) + "%";
      $(".mid", meter).style.left = pct(mid); $(".price", meter).style.left = pct(price);
      $(".lab.p", meter).style.left = "clamp(24px, " + pct(price) + ", calc(100% - 24px))";
      $(".lab.v", meter).style.left = "clamp(52px, " + pct(mid) + ", calc(100% - 52px))";
      var box = $("#vVerdict"), mult = (price / E0).toFixed(0), gap = Math.round(Math.abs(1 - price / mid) * 100), txt, cls;
      if (price <= lo) { cls = "good"; txt = "<strong>Attractive: a margin of safety</strong>The price is below even your cautious estimate. You could be quite wrong about the bakery and still do well."; }
      else if (price < mid * 0.97) { cls = "good"; txt = "<strong>Reasonable, with some room</strong>About " + gap + "% below your central estimate. Not a steal. There is some allowance for error."; }
      else if (price <= mid * 1.03) { cls = ""; txt = "<strong>Fair: you get what you pay for</strong>If your assumptions hold, you earn about the " + rt + "% you asked for. If they are too rosy, you earn less. Nothing protects you."; }
      else if (price <= hi) { cls = "warn"; txt = "<strong>Priced for good news</strong>About " + gap + "% above your central estimate. The purchase works only if the optimistic story comes true."; }
      else { cls = "bad"; txt = "<strong>Excessive: a fine bakery, a poor purchase</strong>The price is above even your sunniest estimate. Nothing about the business changed. Only the price did."; }
      box.className = "verdict " + cls;
      box.innerHTML = txt + '<p class="hint">At this price you pay ' + mult + " times this year&rsquo;s cash.</p>";
    }
    [g, r, p].forEach(function (el) { el.addEventListener("input", function () { update(); }); });
    tiers.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", tiers).forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      update(b.dataset.t);
    });
    update();
  };

  /* ================= 03 Compounding ================= */
  inits.compounding = function () {
    var yEl = $("#cYears"), rEl = $("#cRate"), sEl = $("#cStart"), aEl = $("#cAdd"), gEl = $("#cAge");
    function update(animate) {
      var N = +yEl.value, rate = +rEl.value / 100, start = +sEl.value, add = +aEl.value, age = +gEl.value;
      var v = start, vals = [start], ins = [start];
      for (var y = 1; y <= N; y++) { v = v * (1 + rate) + add; vals.push(v); ins.push(start + add * y); }
      var fin = vals[N], put = ins[N];
      $("#cY").textContent = N; $("#cAgeL").textContent = age + N; $("#cAg").textContent = age;
      $("#cR").textContent = (+rEl.value) + "%"; $("#cS").textContent = money(start); $("#cA").textContent = money(add);
      $("#cFinal").textContent = money(fin);
      $("#cSplit").textContent = put > 0 ? "You put in " + money(put) + ". Time added " + money(fin - put) + "." : "Nothing in, nothing out.";

      var W = 340, H = 200, px = function (i) { return i / N * W; }, py = function (x) { return H - (fin ? x / fin : 0) * (H - 18); };
      var pts = function (arr) { return arr.map(function (x, i) { return px(i).toFixed(1) + "," + py(x).toFixed(1); }); };
      var line = "M" + pts(vals).join(" L"), area = function (arr) { return "M0," + H + " L" + pts(arr).join(" L") + " L" + W + "," + H + " Z"; };
      // milestones: the last three round numbers the line crosses
      var marks = [1e5, 2.5e5, 5e5, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7].filter(function (m) { return m > vals[0] && m < fin * 0.93; }).slice(-3), ms = "";
      marks.forEach(function (m, k) {
        var i = 0; while (vals[i] < m) i++;
        ms += '<g class="ms" style="animation-delay:' + (0.5 + k * 0.25) + 's"><circle cx="' + px(i).toFixed(1) + '" cy="' + py(vals[i]).toFixed(1) + '" r="4" fill="#f4eee1" stroke="#a5523a" stroke-width="2"/><text x="' + (px(i) - 8).toFixed(1) + '" y="' + (py(vals[i]) - 4).toFixed(1) + '" text-anchor="end">' + short(m) + " at " + (age + i) + "</text></g>";
      });
      $("#cChart").innerHTML = '<svg class="' + (animate ? "draw" : "") + '" viewBox="0 0 ' + W + " " + (H + 22) + '" role="img" aria-label="Growth of savings from age ' + age + " to " + (age + N) + '">' +
        '<path class="ar" d="' + area(vals) + '" fill="#2c4536" opacity="0.14"/><path class="ar" d="' + area(ins) + '" fill="#c59a3f"/>' +
        '<path class="ln" pathLength="1" d="' + line + '" fill="none" stroke="#2c4536" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' + ms +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/>' +
        '<text x="0" y="' + (H + 16) + '">Age ' + age + '</text><text x="' + W / 2 + '" y="' + (H + 16) + '" text-anchor="middle">' + (age + Math.round(N / 2)) + '</text><text x="' + W + '" y="' + (H + 16) + '" text-anchor="end">Age ' + (age + N) + "</text></svg>";

      var R = 62, ratio = fin > 0 ? put / fin : 1, sr = Math.max(R * Math.sqrt(ratio), 3), lineY = function (x) { return 60 + 0.344 * (x - 10); };
      var scx = 24 + sr * 0.9, art = $("#snowArt");
      if (!art.firstChild) art.innerHTML = '<svg viewBox="0 0 340 180" role="img" aria-label="A small snowball and the large one it becomes"><line x1="10" y1="60" x2="330" y2="170" stroke="#26221c" stroke-width="1"/><circle id="sbS" fill="#c59a3f"/><circle id="sbB" fill="#fffdf7" stroke="#2c4536" stroke-width="1.5" cx="245" cy="' + (lineY(245) - R / 0.9457).toFixed(1) + '" r="' + R + '"/></svg>';
      var s = $("#sbS"); s.setAttribute("r", sr.toFixed(1)); s.setAttribute("cx", scx.toFixed(1)); s.setAttribute("cy", (lineY(scx) - sr / 0.9457).toFixed(1));
      if (put > 0) {
        $("#snowLine").textContent = "You rolled " + money(put) + " down the hill. It arrived as " + money(fin) + ", " + (fin / put).toFixed(1) + " times the size.";
        var half = 0; while (vals[half] < fin / 2) half++;
        $("#halfLine").textContent = N - half > 0 ? "Half of the final sum arrived in the last " + (N - half) + " of the " + N + " years. That is why the early years feel like nothing is happening." : "";
      } else { $("#snowLine").textContent = "Even a snowball needs a first handful of snow."; $("#halfLine").textContent = ""; }
    }
    [yEl, rEl, sEl, aEl, gEl].forEach(function (el) {
      el.addEventListener("input", function () { update(false); });
      el.addEventListener("change", function () { update(true); });
    });
    update(true);

    /* Ada and Ben: $5,000 at the start of each year for ten years, then untouched to 65 */
    var abR = $("#abRate");
    function path(startAge, rate) {
      var v = 0, out = [0];
      for (var a = 25; a < 65; a++) { if (a >= startAge && a < startAge + 10) v += 5000; v *= 1 + rate; out.push(v); }
      return out;
    }
    function ab(animate) {
      var rate = +abR.value / 100, A = path(25, rate), B = path(35, rate), a = A[40], b = B[40];
      $("#abR").textContent = (+abR.value) + "%";
      var W = 340, H = 180, px = function (i) { return i / 40 * W; }, py = function (x) { return H - x / a * (H - 16); };
      var d = function (arr) { return "M" + arr.map(function (x, i) { return px(i).toFixed(1) + "," + py(x).toFixed(1); }).join(" L"); };
      $("#abChart").innerHTML = '<svg class="' + (animate ? "draw" : "") + '" viewBox="0 0 ' + W + " " + (H + 22) + '" role="img" aria-label="Ada and Ben from age 25 to 65">' +
        '<rect x="0" y="0" width="' + px(10) + '" height="' + H + '" fill="#2c4536" opacity="0.07"/><rect x="' + px(10) + '" y="0" width="' + px(10) + '" height="' + H + '" fill="#a5523a" opacity="0.07"/>' +
        '<path class="ln" pathLength="1" d="' + d(B) + '" fill="none" stroke="#a5523a" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path class="ln" pathLength="1" d="' + d(A) + '" fill="none" stroke="#2c4536" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/>' +
        '<text x="3" y="12">Ada saves</text><text x="' + (px(10) + 3) + '" y="12">Ben saves</text>' +
        '<text x="0" y="' + (H + 16) + '">25</text><text x="' + px(10) + '" y="' + (H + 16) + '" text-anchor="middle">35</text><text x="' + px(20) + '" y="' + (H + 16) + '" text-anchor="middle">45</text><text x="' + W + '" y="' + (H + 16) + '" text-anchor="end">Age 65</text></svg>';
      var row = function (l, x, y, cls) { return '<div class="' + (cls || "") + '"><span>' + l + "</span><b>" + x + "</b><b>" + y + "</b></div>"; };
      $("#abTable").innerHTML = row("", '<i class="k" style="background:#2c4536"></i>Ada', '<i class="k" style="background:#a5523a"></i>Ben', "head") +
        row("Saved", "$50,000", "$50,000") + row("Growth", money(a - 50000), money(b - 50000)) + row("At 65", money(a), money(b), "total");
      $("#abLine").innerHTML = "<strong>Ada finishes with " + money(a - b) + " more.</strong>That is " + (a / b).toFixed(1) + " times Ben&rsquo;s total, from the same $50,000 and the same " + (+abR.value) + "% a year. The only difference is that her money had ten more years.";
    }
    abR.addEventListener("input", function () { ab(false); });
    abR.addEventListener("change", function () { ab(true); });
    ab(true);
  };

  /* ================= 04 Patience ================= */
  inits.patience = function () {
    var cEl = $("#pCost"), panic = $("#pPanic"), tax = $("#pTax"), chase = $("#pChase"), stub = $("#pStub"), M = LG.market;
    var geo = Math.pow(M.reduce(function (a, r) { return a * (1 + r / 100); }, 1), 1 / M.length) - 1;
    $("#pAvg").textContent = (geo * 100).toFixed(1) + "%";
    function edith(stubborn) {
      var m = 8000, gz = 2000, out = [10000];
      M.forEach(function (r, i) { m *= 1 + r / 100; gz *= 0.95; if (!stubborn && i === 4) { m += gz; gz = 0; } out.push(m + gz); });
      return out;
    }
    function update() {
      var cost = +cEl.value, x = 10000, X = [x], sat = 0, E = edith(stub.checked), e = E[30];
      M.forEach(function (r, i) {
        var rr;
        if (panic.checked && i > 0 && M[i - 1] <= -12) { rr = 0; sat++; }
        else {
          rr = r - cost;
          if (chase.checked && i > 0 && M[i - 1] >= 15) rr -= 4;
          if (tax.checked && rr > 0) rr *= 0.75;
        }
        x *= 1 + rr / 100; X.push(x);
      });
      $("#pC").textContent = cost.toFixed(2).replace(/\.?0+$/, "") + "%";
      $("#pE").textContent = money(e); $("#pX").textContent = money(x);
      var W = 340, H = 180, n = M.length, top = Math.max(e, x);
      var line = function (arr) { return arr.map(function (v, i) { return (i ? "L" : "M") + (i / n * W).toFixed(1) + "," + (H - v / top * (H - 12)).toFixed(1); }).join(" "); };
      $("#pChart").innerHTML = '<svg viewBox="0 0 ' + W + " " + (H + 22) + '" role="img" aria-label="Edith and Rex over thirty years">' +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/>' +
        '<path d="' + line(X) + '" fill="none" stroke="#a5523a" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="' + line(E) + '" fill="none" stroke="#2c4536" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<text x="0" y="' + (H + 16) + '">Today</text><text x="' + W + '" y="' + (H + 16) + '" text-anchor="end">Year 30</text></svg>';

      var box = $("#pVerdict"), gap = e - x, busy = cost > 0 || panic.checked || tax.checked || chase.checked, t = "";
      if (!busy && !stub.checked) { box.className = "verdict"; t = "<strong>A tie.</strong>With no costs, no panic and no chasing, Rex is simply Edith with a busier calendar. This Rex is rarely seen in the wild."; }
      else if (gap > 1) { box.className = "verdict bad"; t = "<strong>Being busy cost Rex " + money(gap) + ".</strong>That is " + Math.round(gap / e * 100) + "% of what Edith ended with, from the same market and the same starting sum." + (sat ? " He sat out " + sat + " years to feel safe. Each was among the best of the thirty." : ""); }
      else { box.className = "verdict warn"; t = "<strong>Rex wins, by " + money(-gap) + ".</strong>Not because he was clever. Because Edith spent thirty years being patient with the wrong thing."; }
      if (stub.checked) t += '<p class="hint">Edith&rsquo;s loyalty to the Gazette cost her ' + money(edith(false)[30] - e) + ". Patience with a good business is a virtue. With a bad one it is only stubbornness.</p>";
      box.innerHTML = t;

      var notes = [["Year 1", "Both invest $10,000. Edith also buys a bird feeder."]];
      if (chase.checked) notes.push(["Year 5", "Rex buys what went up most last year, shortly before it stops going up. He will do this again, often."]);
      notes.push(["Year 5", stub.checked ? "The Daily Gazette loses readers again. Edith keeps her shares. Her father read it every morning." : "Edith notices the Daily Gazette loses readers every year. She sells it without ceremony and buys more of what works."]);
      notes.push(["Year 7", panic.checked ? "The market falls 18%. Rex sells everything and feels wise. The following year it rises 27% without him." : "The market falls 18%. Rex holds on, loudly."]);
      notes.push(["Year 16", (panic.checked ? "The market falls 33%. Rex sells again, on principle. " : "The market falls 33%. Rex does not sell, and tells everyone. ") + "Edith does not notice until Thursday."]);
      if (tax.checked) notes.push(["Every April", "Rex pays tax on his winnings. Edith owes nothing yet, so her tax money keeps compounding for her."]);
      notes.push(["Year 30", "Edith has " + money(e) + ". Rex has " + money(x) + " and a great many stories."]);
      $("#pNotes").innerHTML = notes.map(function (n) { return "<li><b>" + n[0] + "</b>" + esc(n[1]) + "</li>"; }).join("");
    }
    [cEl, panic, tax, chase, stub].forEach(function (el) { el.addEventListener("input", update); });
    update();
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
            '<div class="ch-q"><p class="eyebrow">The lesson &middot; our reading</p><p>' + esc(c.lesson) + '</p></div><p class="credit">' + esc(c.img.credit) + "</p></div></article>";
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
    body.innerHTML = '<div class="qw view"><p class="eyebrow">A question worth thinking about &middot; ' + (i === dayIndex ? "Today" : "No. " + (i + 1)) + "</p><h1>" + esc(q.q) + '</h1><div class="choices stack">' +
      q.options.map(function (o, k) { return '<button class="choice" type="button" data-i="' + k + '">' + esc(o.t) + "</button>"; }).join("") + '</div><div id="qwReveal"></div>' +
      '<div class="qw-nav"><a class="btn ghost" href="#/question/' + next.id + '">Another question</a><button class="btn ghost" type="button" id="qwShare">Share this one</button></div></div>';
    $$(".choice", body).forEach(function (b) {
      b.addEventListener("click", function () {
        var o = q.options[+b.dataset.i];
        $$(".choice", body).forEach(function (x) { x.classList.toggle("picked", x === b); x.classList.toggle("dim", x !== b); });
        $("#qwReveal").innerHTML = '<div class="reveal"><p class="resp">' + esc(o.r) + '</p><div class="model"><p class="eyebrow">The principle</p><h3>' + esc(q.principle) + "</h3></div>" +
          "<details><summary>Go a little deeper</summary><p>" + esc(q.deeper) + '</p><p><a class="text-link" href="#/' + q.link.to + '">' + esc(q.link.label) + "</a></p></details></div>";
      });
    });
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
    var wrap = $("#fomoItems"), box = $("#fomoVerdict");
    wrap.innerHTML = LG.fomo.items.map(function (t) { return '<label class="toggle"><input type="checkbox"><span>' + esc(t) + "</span></label>"; }).join("");
    function update() {
      var n = $$("input:checked", wrap).length, v = LG.fomo.verdicts.filter(function (x) { return n <= x.max; })[0];
      box.className = "verdict " + (n === 0 ? "good" : n <= 2 ? "" : n <= 4 ? "warn" : "bad");
      box.innerHTML = "<strong>" + esc(v.title) + "</strong>" + esc(v.text);
    }
    wrap.addEventListener("input", update); update();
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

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
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M";
    if (n >= 1e3) return "$" + Math.round(n / 1e3) + "k";
    return "$" + Math.round(n);
  }
  var millions = function (n) { return "$" + Math.round(n) + " million"; };

  /* ================= Router ================= */
  var views = $$(".view");
  var names = views.map(function (v) { return v.dataset.view; });
  var current = null;

  function route() {
    var h = location.hash || "#/home";
    if (h.indexOf("#/") !== 0) { if (!current) show("home", true); return; }
    var parts = h.slice(2).split("/");
    var name = names.indexOf(parts[0]) >= 0 ? parts[0] : "home";
    show(name);
    if (name === "library" && parts[1]) openQuote(parts[1]);
  }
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

  function openQuote(id) {
    var q = quoteById[id];
    if (!q) return;
    $("#qSheetBody").innerHTML =
      '<p class="big" id="qSheetText">' + esc(q.text) + "</p>" +
      '<p class="by">' + esc(q.who) + "</p>" +
      '<p class="src">' + esc(q.source) + "</p>" +
      "<dl><dt>Where it comes from</dt><dd>" + esc(q.context) + "</dd>" +
      "<dt>The principle</dt><dd>" + esc(q.principle) + "</dd>" +
      "<dt>Try it today</dt><dd>" + esc(q.today) + "</dd></dl>" +
      '<a class="btn" href="#/' + q.link.view + '">' + esc(q.link.label) + "</a>";
    $("#qSheetBody a").addEventListener("click", function () { sheet.close(); });
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
  }
  $("#qClose").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });

  $$("[data-quote]").forEach(function (el) {
    var q = quoteById[el.dataset.quote];
    if (!q) return;
    el.innerHTML = '<button class="qcard" type="button"><p>' + esc(q.text) + "</p><span>" + esc(byline(q)) + " &middot; Open in the library</span></button>";
    el.firstChild.addEventListener("click", function () { openQuote(q.id); });
  });

  /* ================= Home ================= */
  (function hero() {
    var el = $("#heroPhoto"), img = new Image();
    img.onload = function () { el.classList.add("on"); };
    img.src = LG.photos.munger.src;
    $("#stagePhoto").style.backgroundImage = 'url("' + LG.photos.together.src + '")';
  })();

  /* ================= Small chart helpers ================= */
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

  var inits = {};

  /* ================= 01 Business Detective ================= */
  inits.business = function () {
    var tabs = $("#caseTabs"), body = $("#caseBody"), picked = {};
    var labels = { wonderful: "Wonderful", fair: "Fair", avoid: "Avoid" };
    tabs.innerHTML = LG.cases.map(function (c, i) {
      return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(c.name.split(" ").slice(0, 2).join(" ")) + "</button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", tabs).forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      draw(+b.dataset.i);
    });

    function draw(i) {
      var c = LG.cases[i], total = c.cash.reduce(function (a, b) { return a + b; }, 0);
      body.innerHTML =
        '<div class="panel case view"><h2>' + esc(c.name) + '</h2><p class="kind">' + esc(c.kind) + " &middot; a fictional company</p>" +
        '<p class="pitch">' + esc(c.pitch) + "</p>" +
        '<div class="mini"><div><p>Sales, ten years</p>' + bars(c.revenue, "#c59a3f", "#a5523a") + '<p class="sub">$' + c.revenue[0] + "M to $" + c.revenue[9] + "M</p></div>" +
        "<div><p>Cash left for owners</p>" + bars(c.cash, "#2c4536", "#a5523a") + '<p class="sub">Ten year total: ' + (total < 0 ? "minus " : "") + "$" + Math.abs(total) + "M</p></div></div>" +
        c.clues.map(function (k, j) {
          return '<div class="clue"><button type="button" aria-expanded="false" aria-controls="clue' + j + '">' + esc(k.q) + '</button><div id="clue' + j + '"><p>' + esc(k.a) + "</p></div></div>";
        }).join("") +
        '<p class="ask">Your verdict, as an owner</p><div class="choices three">' +
        Object.keys(labels).map(function (k) { return '<button class="choice" type="button" data-v="' + k + '">' + labels[k] + "</button>"; }).join("") +
        '</div><div class="verdict" id="caseVerdict" aria-live="polite"></div></div>';
      $$(".clue button", body).forEach(function (b) {
        b.addEventListener("click", function () {
          var open = b.getAttribute("aria-expanded") === "true";
          b.setAttribute("aria-expanded", !open);
          b.nextElementSibling.classList.toggle("open", !open);
        });
      });
      $$(".choice", body).forEach(function (b) {
        b.addEventListener("click", function () { picked[c.id] = b.dataset.v; verdict(c); });
      });
      if (picked[c.id]) verdict(c);
    }
    function verdict(c) {
      var v = picked[c.id], right = v === c.answer, box = $("#caseVerdict");
      $$(".choice", body).forEach(function (b) { b.classList.toggle("picked", b.dataset.v === v); b.classList.toggle("dim", b.dataset.v !== v); });
      box.className = "verdict " + (right ? "good" : "warn");
      box.innerHTML = "<strong>" + (right ? "We agree." : "You said " + labels[v].toLowerCase() + ". We would say " + labels[c.answer].toLowerCase() + ".") + "</strong>" +
        esc(c.verdict) + '<p class="hint">' + esc(c.takeaway) + "</p>";
    }
    draw(0);
  };

  /* ================= 02 Value ================= */
  inits.value = function () {
    var g = $("#vGrowth"), r = $("#vRate"), p = $("#vPrice"), meter = $("#vMeter");
    meter.innerHTML = '<div class="track"></div><div class="band-v"></div><div class="mid"></div><div class="price"></div><span class="lab p">Price</span><span class="lab v">Your estimate</span>';
    var E0 = 10;
    function val(gr, rt) {
      gr /= 100; rt /= 100;
      var sum = 0, e = E0;
      for (var t = 1; t <= 10; t++) { e *= 1 + gr; sum += e / Math.pow(1 + rt, t); }
      return sum + e * 1.025 / (rt - 0.025) / Math.pow(1 + rt, 10);
    }
    function update() {
      var gr = +g.value, rt = +r.value, price = +p.value;
      var mid = val(gr, rt), lo = val(gr - 2, rt + 1), hi = val(gr + 2, rt - 1);
      var max = Math.max(450, hi * 1.06), pct = function (x) { return Math.min(x / max * 100, 100) + "%"; };
      $("#vG").textContent = gr + "%"; $("#vR").textContent = rt + "%"; $("#vP").textContent = millions(price);
      $("#vEst").textContent = "About " + millions(mid);
      $("#vRange").textContent = "Somewhere between " + millions(lo) + " and " + millions(hi) + ", depending on how wrong you are.";
      $(".band-v", meter).style.left = pct(lo); $(".band-v", meter).style.width = ((hi - lo) / max * 100) + "%";
      $(".mid", meter).style.left = pct(mid); $(".price", meter).style.left = pct(price);
      $(".lab.p", meter).style.left = "clamp(24px, " + pct(price) + ", calc(100% - 24px))";
      $(".lab.v", meter).style.left = "clamp(52px, " + pct(mid) + ", calc(100% - 52px))";
      var box = $("#vVerdict"), mult = (price / E0).toFixed(0), gap = Math.round(Math.abs(1 - price / mid) * 100), t, cls;
      if (price <= lo) { cls = "good"; t = "<strong>A margin of safety</strong>The price is below even your cautious estimate. You could be quite wrong about the bakery and still do well."; }
      else if (price < mid) { cls = "good"; t = "<strong>Reasonable, with some room</strong>You would be paying about " + gap + "% less than your central estimate. Not a steal. There is some allowance for error."; }
      else if (price <= hi) { cls = "warn"; t = "<strong>Priced for good news</strong>You would be paying about " + gap + "% more than your central estimate. The purchase works only if the optimistic story comes true."; }
      else { cls = "bad"; t = "<strong>A fine bakery, a poor purchase</strong>The price is above even your sunniest estimate. Nothing about the business changed. Only the price did."; }
      box.className = "verdict " + cls;
      box.innerHTML = t + '<p class="hint">At this price you pay ' + mult + " times this year&rsquo;s cash.</p>";
    }
    [g, r, p].forEach(function (el) { el.addEventListener("input", update); });
    update();
  };

  /* ================= 03 Compounding ================= */
  inits.compounding = function () {
    var yEl = $("#cYears"), rEl = $("#cRate"), sEl = $("#cStart"), aEl = $("#cAdd");
    function update() {
      var N = +yEl.value, rate = +rEl.value / 100, start = +sEl.value, add = +aEl.value;
      var v = start, vals = [start], ins = [start];
      for (var y = 1; y <= N; y++) { v = v * (1 + rate) + add; vals.push(v); ins.push(start + add * y); }
      var fin = vals[N], put = ins[N];
      $("#cY").textContent = N; $("#cYearsL").textContent = N;
      $("#cR").textContent = (+rEl.value) + "%"; $("#cS").textContent = money(start); $("#cA").textContent = money(add);
      $("#cFinal").textContent = money(fin);
      $("#cSplit").textContent = put > 0 ? "You put in " + money(put) + ". Time added " + money(fin - put) + "." : "Nothing in, nothing out.";

      // chart
      var W = 340, H = 190, px = function (i) { return (i / N * W).toFixed(1); }, py = function (x) { return (H - (fin ? x / fin : 0) * (H - 14)).toFixed(1); };
      var area = function (arr) { return "M0," + H + " " + arr.map(function (x, i) { return "L" + px(i) + "," + py(x); }).join(" ") + " L" + W + "," + H + " Z"; };
      $("#cChart").innerHTML = '<svg viewBox="0 0 ' + W + " " + (H + 22) + '" role="img" aria-label="Growth of savings over ' + N + ' years">' +
        '<path d="' + area(vals) + '" fill="#2c4536"/><path d="' + area(ins) + '" fill="#c59a3f"/>' +
        '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="#26221c" stroke-width="0.8"/>' +
        '<text x="0" y="' + (H + 16) + '">Today</text><text x="' + W / 2 + '" y="' + (H + 16) + '" text-anchor="middle">Year ' + Math.round(N / 2) + '</text><text x="' + W + '" y="' + (H + 16) + '" text-anchor="end">Year ' + N + "</text>" +
        '<text x="' + W + '" y="10" text-anchor="end">' + short(fin) + "</text></svg>";

      // snowball: two circles, areas in proportion
      var R = 62, ratio = fin > 0 ? put / fin : 1, sr = Math.max(R * Math.sqrt(ratio), 3), lineY = function (x) { return 60 + 0.344 * (x - 10); };
      var scx = 24 + sr * 0.9, art = $("#snowArt");
      if (!art.firstChild) art.innerHTML = '<svg viewBox="0 0 340 180" role="img" aria-label="A small snowball and the large one it becomes"><line x1="10" y1="60" x2="330" y2="170" stroke="#26221c" stroke-width="1"/><circle id="sbS" fill="#c59a3f"/><circle id="sbB" fill="#fffdf7" stroke="#2c4536" stroke-width="1.5" cx="245" cy="' + (lineY(245) - R / 0.9457).toFixed(1) + '" r="' + R + '"/></svg>';
      var s = $("#sbS"); s.setAttribute("r", sr.toFixed(1)); s.setAttribute("cx", scx.toFixed(1)); s.setAttribute("cy", (lineY(scx) - sr / 0.9457).toFixed(1));
      if (put > 0) {
        $("#snowLine").textContent = "You rolled " + money(put) + " down the hill. It arrived as " + money(fin) + ", " + (fin / put).toFixed(1) + " times the size.";
        var half = 0; while (vals[half] < fin / 2) half++;
        $("#halfLine").textContent = N - half > 0 ? "Half of the final sum arrived in the last " + (N - half) + " of the " + N + " years. That is why the early years feel like nothing is happening." : "";
      } else { $("#snowLine").textContent = "Even a snowball needs a first handful of snow."; $("#halfLine").textContent = ""; }

      // Ada and Ben
      var a = Math.max(add, 500), f = function (n) { return rate ? (Math.pow(1 + rate, n) - 1) / rate : n; };
      var ada = a * f(10) * Math.pow(1 + rate, 30), ben = a * f(30), big = Math.max(ada, ben);
      $$(".vsAmt").forEach(function (el) { el.textContent = money(a); });
      $("#vsA").textContent = money(ada); $("#vsB").textContent = money(ben);
      $("#vsAin").textContent = "from " + money(a * 10) + " saved"; $("#vsBin").textContent = "from " + money(a * 30) + " saved";
      $("#vsBars").innerHTML = '<div style="width:' + (ada / big * 100) + '%"></div><div style="width:' + (ben / big * 100) + '%"></div>';
      $("#vsLine").innerHTML = ada > ben
        ? "<strong>Ada wins, having saved a third as much.</strong>Her ten year head start was worth more than Ben&rsquo;s thirty years of effort. At age 65, both earned " + (+rEl.value) + "% a year."
        : "<strong>At this rate, Ben wins.</strong>Time is powerful, but it needs a decent return to work with. Raise the rate of return above and watch Ada pass him.";
    }
    [yEl, rEl, sEl, aEl].forEach(function (el) { el.addEventListener("input", update); });
    update();
  };

  /* ================= 04 Patience ================= */
  inits.patience = function () {
    var cEl = $("#pCost"), panic = $("#pPanic"), tax = $("#pTax"), M = LG.market;
    var geo = Math.pow(M.reduce(function (a, r) { return a * (1 + r / 100); }, 1), 1 / M.length) - 1;
    $("#pAvg").textContent = (geo * 100).toFixed(1) + "%";
    function update() {
      var cost = +cEl.value, e = 10000, x = 10000, E = [e], X = [x], sat = 0;
      M.forEach(function (r, i) {
        e *= 1 + r / 100;
        var rr;
        if (panic.checked && i > 0 && M[i - 1] <= -12) { rr = 0; sat++; }
        else { rr = r - cost; if (tax.checked && rr > 0) rr *= 0.75; }
        x *= 1 + rr / 100;
        E.push(e); X.push(x);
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
      var box = $("#pVerdict"), gap = e - x;
      if (gap < 1) { box.className = "verdict"; box.innerHTML = "<strong>A tie.</strong>With no costs, no panic and no yearly tax, Rex is simply Edith with a busier calendar. This Rex is rarely seen in the wild."; }
      else {
        box.className = "verdict bad";
        box.innerHTML = "<strong>Being busy cost Rex " + money(gap) + ".</strong>That is " + Math.round(gap / e * 100) + "% of what Edith ended with. Same market, same starting sum." +
          (sat ? " He sat out " + sat + " years to feel safe, and each was among the best of the thirty." : "");
      }
    }
    [cEl, panic, tax].forEach(function (el) { el.addEventListener("input", update); });
    update();
  };

  /* ================= 05 Think More Clearly ================= */
  inits.thinking = function () {
    var body = $("#chBody"), dots = $("#chDots"), C = LG.challenges, idx = 0;
    dots.innerHTML = C.map(function () { return "<i></i>"; }).join("");
    function draw() {
      $$("i", dots).forEach(function (d, i) { d.classList.toggle("on", i <= idx); });
      if (idx >= C.length) return done();
      var c = C[idx];
      body.innerHTML = '<div class="panel ch view"><p class="num">Situation ' + (idx + 1) + " of " + C.length + '</p><p class="scn">' + esc(c.scenario) + '</p><p class="q">' + esc(c.ask) + '</p><div class="choices">' +
        c.options.map(function (o, i) { return '<button class="choice" type="button" data-i="' + i + '">' + esc(o.t) + "</button>"; }).join("") + '</div><div id="chReveal"></div></div>';
      $$(".choice", body).forEach(function (b) {
        b.addEventListener("click", function () {
          var o = c.options[+b.dataset.i], q = quoteById[c.quote];
          $$(".choice", body).forEach(function (x) { x.classList.toggle("picked", x === b); x.classList.toggle("dim", x !== b); });
          $("#chReveal").innerHTML = '<div class="reveal"><p class="resp">' + esc(o.r) + '</p><div class="model"><p class="eyebrow">The mental model</p><h3>' + esc(c.model) + "</h3><p>" + esc(c.idea) + "</p>" +
            (q ? '<button type="button" id="chQ">In their words: ' + esc(q.who.split(",")[0]) + "</button>" : "") + '</div><button class="btn" type="button" id="chNext">' + (idx === C.length - 1 ? "Finish" : "Next situation") + "</button></div>";
          if (q) $("#chQ").addEventListener("click", function () { openQuote(q.id); });
          $("#chNext").addEventListener("click", function () { idx++; draw(); window.scrollTo({ top: dots.getBoundingClientRect().top + window.scrollY - 76 }); });
        });
      });
    }
    function done() {
      body.innerHTML = '<div class="panel done view"><h2>Eight models. One habit.</h2><p>The habit is the pause between the instinct and the decision. Munger kept a checklist of these and ran through it before anything important.</p><ul>' +
        C.map(function (c) { return "<li>" + esc(c.model) + "</li>"; }).join("") + '</ul><button class="btn ghost" type="button" id="chAgain">Start again</button></div>';
      $("#chAgain").addEventListener("click", function () { idx = 0; draw(); });
    }
    draw();
  };

  /* ================= Archive ================= */
  inits.archive = function () {
    $("#timeline").innerHTML = LG.history.map(function (h) {
      return '<li><p class="yr">' + esc(h.year) + "</p><h2>" + esc(h.title) + '</h2><p class="tease">' + esc(h.teaser) + "</p><details><summary>Read the story</summary><dl>" +
        "<dt>What happened</dt><dd>" + esc(h.what) + "</dd><dt>Why it is interesting</dt><dd>" + esc(h.interesting) + "</dd><dt>The lesson</dt><dd>" + esc(h.lesson) + "</dd><dt>Why it matters now</dt><dd>" + esc(h.today) + "</dd></dl></details></li>";
    }).join("");
  };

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
      }).join("") : '<li class="empty">Nothing matches. As Munger might have said: I have nothing to add.</li>';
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
    $("#credits").innerHTML = Object.keys(LG.photos).map(function (k) {
      var p = LG.photos[k]; return "<li>" + esc(p.credit) + ' <a href="' + p.page + '" rel="noopener">View the original</a></li>';
    }).join("");
  };

  window.addEventListener("hashchange", route);
  route();
})();

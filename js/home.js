(function () {
  const C = window.CONTENT || {};
  const $ = (id) => document.getElementById(id);
  /* [[text]] becomes a highlighted placeholder. Content files are ours, so their HTML is trusted. */
  const fmt = (s) => String(s == null ? "" : s).replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>');
  const plain = (s) => String(s).replace(/\[\[(.+?)\]\]/g, "[$1]").replace(/<[^>]+>/g, "");
  const link = (l) => l.url
    ? '<a class="btn" href="' + l.url + '" target="_blank" rel="noopener noreferrer">' + l.label + " →</a>"
    : '<span class="btn off">' + l.label + ' <span class="ph">link</span></span>';

  /* When a box changes height, slide the content below it instead of letting it jump (as on Guy's site). */
  function slider(box) {
    let end = null;
    return (fn) => {
      if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return fn();
      const from = box.getBoundingClientRect().height;
      fn();
      clearTimeout(end);
      box.style.transition = "none";
      box.style.height = "";
      const to = box.getBoundingClientRect().height;
      if (Math.abs(to - from) < 1) return;
      box.style.height = from + "px";
      void box.offsetHeight;
      box.style.transition = "height 320ms cubic-bezier(0.2, 0.7, 0.2, 1)";
      box.style.height = to + "px";
      end = setTimeout(() => { box.style.transition = ""; box.style.height = ""; }, 360);
    };
  }

  /* ----- 2. Timeline card: year, title, place, what I did ----- */
  function tlCard(card, list, i) {
    const e = list[i];
    const body = Array.isArray(e.text)
      ? '<ul class="pts">' + e.text.map((t) => "<li>" + fmt(t) + "</li>").join("") + "</ul>"
      : e.text ? "<p>" + fmt(e.text) + "</p>" : "";
    card.className = "tl-card k-" + e.kind;
    card.innerHTML = '<div class="yr">' + fmt(e.date) + "</div><h3>" + fmt(e.role) + "</h3>" + (e.org ? '<p class="org">' + fmt(e.org) + "</p>" : "") + body;
    card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
  }
  const ALL = C.timeline || [];
  const latestWork = (list) => { const n = list.findIndex((e) => e.now); return n >= 0 ? n : list.reduce((best, e, i) => (e.kind === "work" ? i : best), 0); };

  /* ----- 2. One line from school through the army, then splitting into education and work ----- */
  (function () {
    const box = $("br"), card = $("br-card");
    if (!box || !ALL.length) return;
    const Y = { trunk: 50, edu: 20, work: 80, sub: 76 };
    const spread = (n, a, z) => Array.from({ length: n }, (_, k) => (n === 1 ? (a + z) / 2 : a + ((z - a) * k) / (n - 1)));
    const by = (t) => ALL.map((e, i) => ({ e, i })).filter((o) => o.e.track === t);
    const place = {};
    const trunk = by("trunk"); spread(trunk.length, 3, 18).forEach((x, k) => { place[trunk[k].i] = x; });
    by("sub").forEach((o) => { place[o.i] = 18; });
    const edu = by("edu"); spread(edu.length, 42, 95).forEach((x, k) => { place[edu[k].i] = x; });
    const work = by("work"); spread(work.length, 37, 96).forEach((x, k) => { place[work[k].i] = x; });
    const nodes = ALL.map((e, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bn k-" + e.kind + " t-" + e.track + (e.unsure ? " unsure" : "") + (e.course ? " is-course" : "");
      b.style.left = place[i] + "%";
      b.style.top = Y[e.track] + "%";
      b.dataset.i = i;
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", plain(e.role + ", " + e.date));
      if (e.now) b.classList.add("is-now");
      b.style.transitionDelay = Math.round(250 + place[i] * 9) + "ms"; /* pop in left to right as the line draws */
      const parts = e.short.split(" · ");
      b.innerHTML = "<i></i><span><small>" + (e.date.indexOf("[[") < 0 ? e.date : "year ?") + "</small><b>" + parts[0] + "</b>" + (parts[1] ? "<em>" + parts[1] + "</em>" : "") + "</span>";
      box.appendChild(b);
      return b;
    });
    let cur = -1;
    const slide = slider(card);
    function show(i) {
      if (i === cur) return;
      cur = i;
      slide(() => {
        nodes.forEach((n, k) => n.setAttribute("aria-pressed", String(k === i)));
        tlCard(card, ALL, i);
      });
    }
    box.addEventListener("click", (ev) => { const b = ev.target.closest(".bn"); if (b) show(+b.dataset.i); });
    box.addEventListener("mouseover", (ev) => { const b = ev.target.closest(".bn"); if (b) show(+b.dataset.i); });
    box.addEventListener("focusin", (ev) => { const b = ev.target.closest(".bn"); if (b) show(+b.dataset.i); });
    show(latestWork(ALL));
  })();

  /* ----- 3. Two possible worlds, then five things I look at ----- */
  (function () {
    const W = C.worlds, B = C.beliefs || [];
    if (W) {
      /* Fixed pseudo-random scatter so the picture is the same on every load. */
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      let many = "";
      for (let k = 0; k < 46; k++) many += '<i style="left:' + (4 + rnd() * 90) + "%;top:" + (8 + rnd() * 80) + "%;--d:" + (2 + rnd() * 4.5).toFixed(1) + "px;--t:" + (3 + rnd() * 4).toFixed(1) + "s;--w:" + (-rnd() * 5).toFixed(1) + 's"></i>';
      const few = [[24, 40, 34], [62, 32, 46], [80, 72, 28], [42, 76, 22]].map((c, k) => '<i style="left:' + c[0] + "%;top:" + c[1] + "%;--d:" + c[2] + "px;--t:" + (5 + k) + "s;--w:" + -k + 's"></i>').join("");
      $("worlds").innerHTML = '<p class="w-lead">' + fmt(W.lead) + "</p>" + (W.sub ? '<p class="w-sub">' + fmt(W.sub) + "</p>" : "") + (W.bridge ? '<p class="w-bridge">' + fmt(W.bridge) + "</p>" : "") + '<div class="w-pair"><figure class="w many"><div>' + many + "</div><figcaption>" + fmt(W.many) + '</figcaption></figure><span class="w-or">or</span><figure class="w few"><div>' + few + "</div><figcaption>" + fmt(W.few) + '</figcaption></figure></div>' + (W.both ? '<p class="w-both">' + fmt(W.both) + "</p>" : "") + (W.note ? '<p class="w-note">' + fmt(W.note) + "</p>" : "") + '<p class="w-close">' + fmt(W.close) + " ↓</p>";
    }
    const ICON = {
      signal: '<path d="M3 12h2M7 8v8M11 4v16M15 9v6M19 11v2"/><circle cx="11" cy="12" r="10.5" opacity=".25"/>',
      people: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M2.500 20c0-3.300 2.500-5.500 5.500-5.500s5.500 2.200 5.500 5.500M14.500 15c3.200-1 7 .8 7 4.500"/>',
      adapt: '<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>',
      founder: '<path d="M12 21v-9M12 12c0-4 2.500-7 7-7 0 4.500-3 7-7 7zM12 15c0-3-2-5-6-5 0 3.500 2.500 5 6 5z"/>',
      network: '<circle cx="12" cy="5" r="2.200"/><circle cx="5" cy="18" r="2.200"/><circle cx="19" cy="18" r="2.200"/><circle cx="12" cy="13" r="1.600"/><path d="M12 7.200v4.200M10.700 14 6.500 16.500M13.300 14l4.200 2.500"/>',
    };
    const box = $("beliefs"), card = $("b-card");
    box.innerHTML = B.map((b, i) =>
      '<button type="button" data-i="' + i + '" aria-pressed="false"><em>' + (i + 1) + '</em><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[b.icon] || "") + "</svg><b>" + fmt(b.key) + "</b></button>"
    ).join("");
    function show(i) {
      Array.from(box.children).forEach((x, k) => x.setAttribute("aria-pressed", String(k === i)));
      card.innerHTML = "<h3>" + fmt(B[i].title) + "</h3><p>" + fmt(B[i].text) + "</p>";
      card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
    }
    box.addEventListener("click", (ev) => { const b = ev.target.closest("button"); if (b) show(+b.dataset.i); });
    if (B.length) show(0);
  })();

  /* ----- Projects: hexagons in order (market → thesis → company → founder), each opens a pop-up ----- */
  (function () {
    const P = (C.projects || []).filter((p) => !p.hide), box = $("hexes"), dlg = $("proj"), body = $("proj-body");
    if (!P.length || !box || !dlg) return;
    const PIC = {
      map: '<path d="M18 28 38 20l24 8 20-8v52l-20 8-24-8-20 8z" fill="#FFF8EC"/><path d="M38 20v52M62 28v52" stroke="#E2DBCB" stroke-width="3"/><circle cx="28" cy="44" r="5" fill="#D9643A"/><circle cx="50" cy="56" r="5" fill="#3B7FC4"/><circle cx="72" cy="40" r="5" fill="#1F6F5B"/><circle cx="70" cy="62" r="4" fill="#7A6CC4"/>',
      research: '<path d="M22 30h8l7 30h32l6-22H34" fill="none" stroke="#FFF8EC" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="70" r="5" fill="#FFF8EC"/><circle cx="64" cy="70" r="5" fill="#FFF8EC"/><circle cx="66" cy="34" r="13" fill="#FFF8EC" stroke="#3B4A44" stroke-width="4"/><path d="M75 43l9 9" stroke="#3B4A44" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="34" r="4" fill="#D9643A"/>',
      thesis: '<circle cx="46" cy="54" r="28" fill="#FFF8EC"/><circle cx="46" cy="54" r="18" fill="none" stroke="#E2C9A6" stroke-width="4"/><circle cx="46" cy="54" r="7" fill="#D9643A"/><path d="M46 54 78 22" stroke="#3B4A44" stroke-width="4" stroke-linecap="round"/><path d="M70 18h10v10" fill="none" stroke="#3B4A44" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
      case: '<rect x="25" y="16" width="50" height="66" rx="6" fill="#FFF8EC"/><rect x="33" y="25" width="24" height="5" rx="2.5" fill="#CFC7B5"/><rect x="33" y="34" width="16" height="4" rx="2" fill="#E2DBCB"/><rect x="34" y="56" width="8" height="18" rx="2" fill="#D9643A"/><rect x="46" y="48" width="8" height="26" rx="2" fill="#3B7FC4"/><rect x="58" y="38" width="8" height="36" rx="2" fill="#1F6F5B"/>',
      network: '<path d="M50 50 27 30M50 50l25-18M50 50 30 74M50 50l22 22" stroke="#FFF8EC" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="13" fill="#FFF8EC"/><circle cx="27" cy="30" r="8" fill="#D9643A"/><circle cx="75" cy="32" r="9" fill="#3B7FC4"/><circle cx="30" cy="74" r="7" fill="#7A6CC4"/><circle cx="72" cy="72" r="8" fill="#1F6F5B"/>',
    };
    const PART = {
      why: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>',
      how: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
      found: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
      next: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    };
    const svg = (k) => '<svg viewBox="0 0 100 100" aria-hidden="true">' + (PIC[k] || "") + "</svg>";
    const parts = C.storyParts || [];
    const slide = (d, n) => d.folder + String(n).padStart(2, "0") + ".jpg" + (d.v ? "?v=" + d.v : "");

    box.innerHTML = P.map((p, i) =>
      '<button type="button" class="hex" data-i="' + i + '" style="--c:' + p.color + '" aria-haspopup="dialog"><span class="hex-in">' + svg(p.icon) + "<b>" + fmt(p.short || p.title) + '</b></span></button>'
    ).join("");

    /* The network constellation: a small preview on the side (the page drawn at 640px, scaled down);
       a click opens it large in its own dialog. */
    const SKY = "assets/network/constellation.html", SKY_W = 640;
    function constellation(p) {
      return '<aside class="sky"><button type="button" class="sky-thumb" data-sky aria-label="Open the network map large">' +
        '<iframe src="' + SKY + '" title="Network map preview" tabindex="-1" aria-hidden="true" scrolling="no"></iframe></button>' +
        '<button type="button" class="pj-open" data-sky>Open the map large →</button>' +
        (p.caption ? "<p class=\"sky-cap\">" + fmt(p.caption) + "</p>" : "") + "</aside>";
    }
    /* Fit an iframe's height to its page; for the preview, also scale the 640px page to the box width. */
    function fitFrame(fr, scaled) {
      const fit = () => {
        try {
          const h = Math.ceil(fr.contentDocument.body.getBoundingClientRect().height);
          if (!scaled) { fr.style.height = h + "px"; return; }
          const box = fr.parentNode, k = box.clientWidth / SKY_W;
          fr.style.width = SKY_W + "px"; fr.style.height = h + "px"; fr.style.transform = "scale(" + k + ")";
          box.style.height = Math.ceil(h * k) + "px";
        } catch (e) {}
      };
      fr.addEventListener("load", () => { fit(); try { new ResizeObserver(fit).observe(fr.contentDocument.body); } catch (e) {} });
      if (scaled) new ResizeObserver(fit).observe(fr.parentNode);
    }
    const sky = $("sky"), skyFrame = $("sky-frame");
    if (sky) {
      fitFrame(skyFrame, false);
      $("sky-x").addEventListener("click", () => sky.close());
      sky.addEventListener("click", (e) => { if (e.target === sky) sky.close(); });
    }
    function openSky() {
      if (!skyFrame.getAttribute("src")) skyFrame.src = SKY;
      sky.showModal();
    }

    /* Case study: a slim sideways funnel of my filters ending in the pick, then why it, and what's still open. */
    function funnelStrip(p) {
      const F = p.funnel, rows = [F.start].concat(F.filters || []);
      const bars = rows.map((t, k) =>
        '<li style="--k:' + k + '">' + (k ? "" : "<b>") + fmt(t) + (k ? "" : "</b>") + "</li>"
      ).join("");
      return '<div class="fn"><ol class="fn-bars" aria-label="How I narrowed the list">' + bars +
        '<li class="fn-pick" style="--k:' + rows.length + '"><strong>' + fmt(F.pick) + "</strong></li></ol>" +
        '<p class="fn-line"><b>' + fmt(F.pick) + "</b> · " + fmt(F.pickLine) + "</p></div>";
    }
    function funnelWhy(p) {
      return '<ul class="fn-why">' + (p.reasons || []).map((r, k) =>
        '<li class="fn-' + r.mark + '" style="--k:' + k + '"><i aria-hidden="true">' + (r.mark === "ask" ? "?" : "✓") + "</i><h5>" + fmt(r.label) + "</h5><p>" + fmt(r.text) + "</p></li>"
      ).join("") + "</ul>";
    }

    function open(p) {
      const d = p.deck;
      /* sections: free headings, numbered (like Guy's project pages); otherwise the four fixed parts. */
      const isSky = p.visual === "constellation";
      const story = p.funnel ? funnelWhy(p) : p.sections
        ? '<div class="pj-flow' + (p.layout === "lines" ? " pj-lines" : "") + '"><ol>' + p.sections.map((s, k) =>
            "<li><h5>" + fmt(s.label) + "</h5><p>" + fmt(s.text) + "</p></li>"
          ).join("") + "</ol>" + (p.bottom ? '<p class="pj-bottom"><b>Bottom line</b>' + fmt(p.bottom) + "</p>" : "") + "</div>"
        : '<ol class="pj-story">' + parts.map((s) =>
            '<li><svg viewBox="0 0 24 24" aria-hidden="true">' + (PART[s.key] || "") + "</svg><h5>" + s.label + "</h5><p>" + fmt((p.story || {})[s.key]) + "</p></li>"
          ).join("") + "</ol>";
      let side = isSky ? constellation(p) : "";
      if (d) {
        const cover = d.count
          ? '<img src="' + slide(d, 1) + '" alt="" draggable="false" />'
          : '<span class="pj-cover-ph"><span class="ph">deck</span><small>' + d.folder + "01.jpg</small></span>";
        side = '<aside class="pj-deck"><button type="button" class="pj-cover" data-deck' + (d.count ? "" : " disabled") + ">" + cover + '</button><button type="button" class="pj-open" data-deck' + (d.count ? "" : " disabled") + ">View the deck" + (d.count ? " · " + d.count + " slides" : "") + " →</button></aside>";
      }
      body.innerHTML =
        '<article class="pj' + (d ? " has-deck" : "") + (isSky ? " has-sky" : "") + '"><header><span class="ex-n" style="--c:' + p.color + '">' + svg(p.icon) + '</span><p class="pj-step">' + (P.indexOf(p) + 1) + " · " + fmt(p.step) + "</p><h3>" + fmt(p.title) + "</h3><p>" + fmt(p.line) + "</p></header>" +
        (p.funnel ? funnelStrip(p) : "") +
        '<div class="pj-body">' + story + side + "</div></article>";
      body.querySelectorAll("[data-deck]").forEach((b) => b.addEventListener("click", () => deck(p)));
      const thumb = body.querySelector(".sky-thumb iframe");
      if (thumb) fitFrame(thumb, true);
      body.querySelectorAll("[data-sky]").forEach((b) => b.addEventListener("click", openSky));
      dlg.classList.toggle("wide", isSky);
      dlg.setAttribute("aria-label", plain(p.title));
      dlg.showModal();
      dlg.scrollTop = 0;
    }

    /* Deck viewer: slides as images, arrows and keys, nothing to download. */
    const dk = $("deck"), img = $("deck-img"), cnt = $("deck-n");
    let D = null, n = 1;
    function go(k) {
      n = Math.max(1, Math.min(D.count, k));
      img.src = slide(D, n);
      cnt.textContent = n + " / " + D.count;
      $("deck-prev").disabled = n === 1;
      $("deck-next").disabled = n === D.count;
    }
    function deck(p) {
      if (!p.deck || !p.deck.count) return;
      D = p.deck;
      $("deck-title").innerHTML = fmt(p.title);
      dk.showModal();
      go(1);
    }
    $("deck-prev").addEventListener("click", () => go(n - 1));
    $("deck-next").addEventListener("click", () => go(n + 1));
    $("deck-x").addEventListener("click", () => dk.close());
    dk.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight") go(n + 1);
      if (ev.key === "ArrowLeft") go(n - 1);
    });
    img.addEventListener("contextmenu", (ev) => ev.preventDefault());

    let opener = null;
    box.addEventListener("click", (ev) => {
      const b = ev.target.closest(".hex"); if (!b) return;
      opener = b;
      open(P[+b.dataset.i]);
    });
    $("proj-x").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { if (opener) opener.focus(); });
  })();

  /* ----- 4. Hobbies: polaroids that flip on hover (tap on touch). The photo opens large in a lightbox. ----- */
  if (C.hobbiesIntro) $("hobbies-intro").innerHTML = fmt(C.hobbiesIntro);
  const hobs = C.hobbies || [];
  const hl = $("hobbies");
  hl.innerHTML = hobs.map((h) =>
    '<li class="card"><div class="flip-in">' +
      '<div class="face front"><div class="pic"><span class="pic-ph" aria-hidden="true">' + (h.icon || "") + '</span></div>' +
        '<h3 class="cap">' + fmt(h.title) + '</h3></div>' +
      '<div class="face back"><b>' + fmt(h.title) + '</b><span>' + fmt(h.back || "") + '</span>' +
        '<button type="button" class="zoom" hidden>See the photo <span aria-hidden="true">⤢</span></button></div>' +
    '</div></li>'
  ).join("");
  const cards = Array.from(hl.children);
  /* Photos appear only once the file exists, so the icon placeholder stays until then. */
  hobs.forEach((h, i) => {
    if (!h.photo) return;
    const im = new Image();
    im.onload = () => {
      const pic = cards[i].querySelector(".pic");
      pic.textContent = ""; im.alt = ""; pic.appendChild(im);
      cards[i].classList.add("has-photo");
      cards[i].querySelector(".zoom").hidden = false;
    };
    im.src = h.photo;
  });
  const lb = $("lightbox");
  function openPhoto(i) {
    const h = hobs[i];
    $("lb-img").src = h.full || h.photo;
    $("lb-img").alt = plain(h.title);
    $("lb-cap").innerHTML = fmt(h.title);
    lb.showModal();
  }
  $("lb-x").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (ev) => { if (ev.target === lb) lb.close(); });
  const canHover = matchMedia("(hover: hover)");
  hl.addEventListener("click", (ev) => {
    const card = ev.target.closest(".card");
    if (!card) return;
    const i = cards.indexOf(card);
    /* With a mouse, hover already shows the text, so a click opens the photo. On touch, a tap flips. */
    if (ev.target.closest(".zoom") || (canHover.matches && card.classList.contains("has-photo"))) return openPhoto(i);
    card.classList.toggle("on");
  });

  /* Portrait: use images/lihi.jpg when it exists */
  const pic = new Image();
  pic.onload = () => { $("portrait").querySelector(".portrait-ph").replaceWith(pic); };
  pic.alt = "Portrait of Lihi Kreiner";
  pic.src = "images/lihi.jpg";

  /* ----- Section dots, reveal, J/K ----- */
  const secs = Array.from(document.querySelectorAll("[data-nav]"));
  const dots = $("dots");
  dots.innerHTML = secs.map((s) => '<a href="#' + s.id + '"><span>' + s.dataset.nav + "</span></a>").join("");
  const dotEls = Array.from(dots.children);
  let cur = 0;
  const spy = new IntersectionObserver((list) => list.forEach((en) => {
    if (!en.isIntersecting) return;
    cur = secs.indexOf(en.target);
    dotEls.forEach((d, i) => d.classList.toggle("on", i === cur));
  }), { rootMargin: "-45% 0px -45% 0px" });
  secs.forEach((s) => spy.observe(s));
  const io = new IntersectionObserver((list) => list.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.25 });
  document.querySelectorAll(".reveal, .branch").forEach((el) => io.observe(el));
  addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
    const k = ev.key.toLowerCase();
    if (k !== "j" && k !== "k") return;
    const next = secs[Math.max(0, Math.min(secs.length - 1, cur + (k === "j" ? 1 : -1)))];
    next.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();

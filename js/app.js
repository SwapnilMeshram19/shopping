(() => {
  const SITE = window.SITE || {};
  const PRODUCTS = window.PRODUCTS || [];
  const $ = (id) => document.getElementById(id);

  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of kids) if (c != null) n.append(c);
    return n;
  };

  /* ---------- Profile ---------- */
  const firstName = (SITE.name || "").split(" ")[0];
  document.title = `${firstName}'s Picks — shop the looks from my reels`;
  $("name").textContent = SITE.name || "";
  $("handle").textContent = SITE.handle || "";
  $("bio").textContent = SITE.bio || "";
  $("ai-note").textContent = SITE.aiNote || "";
  if (SITE.avatar) $("avatar").append(el("img", { src: SITE.avatar, alt: SITE.name }));
  else $("avatar").textContent = (SITE.name || "").split(" ").map(w => w[0]).join("").slice(0, 2);

  const icons = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>'
  };
  for (const key of ["instagram", "youtube"]) {
    if (!SITE[key]) continue;
    const a = el("a", { href: SITE[key], target: "_blank", rel: "noopener" });
    a.innerHTML = icons[key];
    a.append(key === "instagram" ? "Instagram" : "YouTube");
    $("socials").append(a);
  }

  /* ---------- Data ---------- */
  const items = [...PRODUCTS].sort((a, b) => (b.added || "").localeCompare(a.added || ""));
  const selected = new Map(items.map(p => [p.code, 0]));   // chosen colour index per product
  const categories = ["All", ...new Set(items.map(p => p.category).filter(Boolean))];
  let activeCat = "All";

  const variant = (p) => {
    const c = (p.colors || [])[selected.get(p.code)] || {};
    return { name: c.name || "", image: c.image || p.image || "", link: c.link || p.link || "#" };
  };

  const lookUrl = (p) => `${location.origin}${location.pathname}#${p.code}`;

  /* ---------- Pieces ---------- */
  function media(p, size) {
    const v = variant(p);
    if (v.image) {
      return el("img", { src: v.image, alt: `${p.title}${v.name ? ", " + v.name : ""}`, loading: size === "lg" ? "eager" : "lazy" });
    }
    const hexes = (p.colors || []).map(c => c.hex);
    const pick = (p.colors || [])[selected.get(p.code)];
    const bg = pick ? pick.hex : (hexes[0] || "#1e2a5a");
    return el("div", { class: "swatch-card", style: `--c:${bg}` },
      el("span", {}, v.name || p.title));
  }

  function tag(p) {
    return el("span", { class: "tag", "aria-hidden": "true" },
      el("small", {}, "Look no."), el("b", {}, p.code));
  }

  function swatches(p, onPick, large) {
    const wrap = el("div", { class: `swatches${large ? " swatches-lg" : ""}`, role: "group", "aria-label": "Colours" });
    (p.colors || []).forEach((c, i) => {
      wrap.append(el("button", {
        type: "button", class: "sw", style: `--c:${c.hex}`,
        "aria-label": c.name, title: c.name,
        "aria-pressed": String(selected.get(p.code) === i),
        onclick: (e) => { e.stopPropagation(); selected.set(p.code, i); onPick(); }
      }));
    });
    return wrap;
  }

  /* ---------- Card ---------- */
  function card(p) {
    const node = el("article", { class: "card", id: `look-${p.code}` });

    const paint = () => {
      const v = variant(p);
      node.replaceChildren(
        el("button", { type: "button", class: "card-media", "aria-label": `Look ${p.code}: ${p.title}. Open details`, onclick: () => openSheet(p) },
          media(p), tag(p), p.isNew ? el("span", { class: "new" }, "New") : null),
        el("div", { class: "card-body" },
          p.brand ? el("p", { class: "brand" }, p.brand) : null,
          el("h3", { class: "title" }, p.title),
          (p.colors || []).length ? swatches(p, paint) : null,
          el("a", { class: "buy", href: v.link, target: "_blank", rel: "sponsored nofollow noopener",
                    "aria-label": `Buy ${p.title}${v.name ? " in " + v.name : ""} on Amazon` }, "Buy on Amazon")
        )
      );
    };
    paint();
    node._paint = paint;
    return node;
  }

  /* ---------- Chips ---------- */
  for (const c of categories) {
    $("chips").append(el("button", {
      type: "button", class: "chip", "aria-pressed": String(c === activeCat),
      onclick: () => {
        activeCat = c;
        document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x.textContent === c)));
        render();
      }
    }, c));
  }

  /* ---------- Render ---------- */
  function render() {
    const raw = $("q").value.trim().toLowerCase();
    const q = raw.replace(/^(look\s*(no\.?)?\s*)?#?/, "").trim();
    const list = items.filter(p => {
      if (activeCat !== "All" && p.category !== activeCat) return false;
      if (!q) return true;
      if (/^\d+$/.test(q)) return String(p.code).startsWith(q);
      const hay = [p.code, p.title, p.brand, p.category, ...(p.colors || []).map(c => c.name)].join(" ").toLowerCase();
      return q.split(/\s+/).every(w => hay.includes(w));
    });

    const grid = $("grid");
    if (!list.length) {
      grid.replaceChildren(el("div", { class: "empty" },
        el("p", { class: "empty-title" }, q ? `No look numbered ${q}` : "No looks in this category yet"),
        el("p", {}, q ? "Check the number shown at the end of the reel, or clear the search to see everything." : "Pick another category above.")));
    } else {
      grid.replaceChildren(...list.map(card));
    }
    $("count").textContent = list.length === items.length
      ? `${items.length} look${items.length === 1 ? "" : "s"}`
      : `${list.length} of ${items.length}`;
  }
  $("q").addEventListener("input", render);

  /* ---------- Detail sheet ---------- */
  const sheet = $("sheet");
  let current = null;

  function paintSheet() {
    const p = current, v = variant(p);
    $("sheet-media").replaceChildren(media(p, "lg"), tag(p));
    $("sheet-brand").textContent = p.brand || "";
    $("sheet-title").textContent = p.title;
    $("sheet-colour").textContent = v.name ? `Colour: ${v.name}` : "";
    $("sheet-swatches").replaceChildren(...((p.colors || []).length ? [swatches(p, () => { paintSheet(); syncCard(); }, true)] : []));
    const buy = $("sheet-buy");
    buy.href = v.link;
    buy.setAttribute("aria-label", `Buy ${p.title}${v.name ? " in " + v.name : ""} on Amazon`);
  }
  const syncCard = () => { const n = document.getElementById(`look-${current.code}`); if (n && n._paint) n._paint(); };

  function openSheet(p) {
    current = p;
    paintSheet();
    if (!sheet.open) sheet.showModal();
    history.replaceState(null, "", `#${p.code}`);
  }
  function closeSheet() {
    sheet.close();
  }
  sheet.addEventListener("close", () => { history.replaceState(null, "", location.pathname + location.search); });
  $("sheet-close").addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });

  $("sheet-share").addEventListener("click", async () => {
    const url = lookUrl(current);
    const data = { title: `${current.title} — Look no. ${current.code}`, url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      toast("Link copied");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      toast("Couldn't share. Copy the address bar instead.");
    }
  });

  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Deep links: /#101 or ?look=101 ---------- */
  function openFromUrl() {
    const code = (new URLSearchParams(location.search).get("look") || location.hash.replace(/^#(look-)?/, "")).trim();
    if (!code) return;
    const p = items.find(x => String(x.code) === code);
    if (!p) { $("q").value = code; render(); return; }
    const node = document.getElementById(`look-${code}`);
    if (node) {
      node.scrollIntoView({ block: "center" });
      node.classList.remove("found"); void node.offsetWidth; node.classList.add("found");
    }
    openSheet(p);
  }

  render();
  addEventListener("hashchange", () => { if (!sheet.open) openFromUrl(); });
  openFromUrl();
})();

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const img = (id, w = 700, h = 560) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

/* ---------- 甜點資料 ---------- */
const MENU = [
  {
    id: "framboise", cat: "cake", tag: "人氣 No.1", hot: true,
    name: "莓果玫瑰慕斯", fr: "Framboise Rose", price: 220, photo: "1761637604698-0f9e9d3278ee",
    desc: "大湖草莓與覆盆子慕斯，夾入玫瑰荔枝凍，酸甜輕盈。",
    detail: "以大湖草莓與覆盆子打成的果泥慕斯為主體，中心藏著玫瑰荔枝凍，表面淋上覆盆子鏡面。玫瑰香氣細緻而不濃烈，底層的杏仁酥餅帶來香脆口感。",
    ingredients: "草莓、覆盆子、玫瑰、荔枝、杏仁", allergens: "蛋、奶、堅果", keep: "冷藏 2 日"
  },
  {
    id: "opera", cat: "cake",
    name: "屏東可可歌劇院", fr: "Opéra Pingtung", price: 240, photo: "1761637604893-f049f46d2bcd",
    desc: "七層經典 Opéra，使用屏東 70% 單一產區巧克力。",
    detail: "杏仁海綿蛋糕浸潤咖啡糖漿，交疊咖啡奶油霜與屏東 70% 甘納許，共七層。頂部以香緹與巧克力片裝飾，濃郁而不甜膩。",
    ingredients: "屏東可可、咖啡、杏仁、發酵奶油", allergens: "蛋、奶、堅果、麩質", keep: "冷藏 3 日"
  },
  {
    id: "cassis", cat: "cake", tag: "冬季限定",
    name: "黑醋栗巧克力慕斯", fr: "Cassis Chocolat", price: 230, photo: "1759146233677-292a2f1a2236",
    desc: "苦甜巧克力慕斯與黑醋栗果凝，帶有微微酒香。",
    detail: "冬季限定。苦甜巧克力慕斯中包覆黑醋栗果凝與香草奶霜，頂端綴以新鮮黑莓。果酸與可可的苦韻層層交織，尾韻帶有淡淡黑醋栗香甜酒香氣。",
    ingredients: "黑巧克力、黑醋栗、黑莓、香草", allergens: "蛋、奶、含酒精", keep: "冷藏 2 日"
  },
  {
    id: "pistache", cat: "cake",
    name: "西西里開心果千層", fr: "Mille-feuille Pistache", price: 230, photo: "1785960160511-aa7ed5af05e1",
    desc: "焦糖化千層酥皮夾入開心果慕斯琳，外層裹滿開心果碎。",
    detail: "三層焦糖化千層酥皮，夾入以西西里勃朗特開心果醬製作的慕斯琳奶油，外層裹上烘烤開心果碎，頂部擠上香草鮮奶油。酥脆與綿滑並存。",
    ingredients: "西西里開心果、發酵奶油、香草", allergens: "蛋、奶、堅果、麩質", keep: "冷藏當日"
  },
  {
    id: "fruits", cat: "tart",
    name: "季節莓果塔", fr: "Tarte aux Fruits Rouges", price: 200, photo: "1778448699282-ec9834cb5812",
    desc: "香草卡士達鋪滿藍莓、黑莓與草莓，酥脆杏仁塔皮。",
    detail: "手作甜塔皮烤至金黃，填入香草卡士達，再鋪上當日進貨的藍莓、黑莓與草莓，最後撒上糖粉。簡單的組合，考驗的是每一樣食材的品質。",
    ingredients: "藍莓、黑莓、草莓、香草、杏仁", allergens: "蛋、奶、堅果、麩質", keep: "冷藏當日"
  },
  {
    id: "citron", cat: "tart",
    name: "經典檸檬塔", fr: "Tarte au Citron", price: 180, photo: "1768236360495-8c32c6645590",
    desc: "屏東檸檬凝乳搭配香緹鮮奶油與覆盆子。",
    detail: "使用屏東無毒檸檬的汁與皮熬煮凝乳，酸度明亮。搭配一球香緹鮮奶油與新鮮覆盆子，在酸與甜之間取得平衡。",
    ingredients: "屏東檸檬、覆盆子、發酵奶油", allergens: "蛋、奶、麩質", keep: "冷藏 2 日"
  },
  {
    id: "eclair-caramel", cat: "petit",
    name: "海鹽焦糖閃電泡芙", fr: "Éclair Caramel", price: 160, photo: "1774119637002-f14d666851f6",
    desc: "給宏德海鹽焦糖卡士達，鏡面焦糖淋面。",
    detail: "閃電泡芙填入以法國給宏德海鹽熬煮的焦糖卡士達，表面淋上鏡面焦糖，並以三片奶油酥餅點綴，鹹甜交織。",
    ingredients: "焦糖、海鹽、發酵奶油", allergens: "蛋、奶、麩質", keep: "冷藏當日"
  },
  {
    id: "chou", cat: "petit",
    name: "香草奶油泡芙", fr: "Chou à la Crème", price: 90, photo: "1791968858286-9582a3d1556d",
    desc: "大溪地香草卡士達，現點現擠保留酥脆。",
    detail: "酥皮泡芙在點餐後才填入大溪地香草卡士達，保留外殼最酥脆的口感。建議於 30 分鐘內享用。",
    ingredients: "大溪地香草、鮮乳、發酵奶油", allergens: "蛋、奶、麩質", keep: "建議當下享用"
  },
  {
    id: "macarons", cat: "petit", tag: "送禮首選",
    name: "馬卡龍禮盒（8 入）", fr: "Coffret Macarons", price: 480, photo: "1569864358642-9d1684040f43",
    desc: "伯爵茶、開心果、海鹽焦糖、玫瑰荔枝等八種風味。",
    detail: "八種風味各一：伯爵茶、開心果、海鹽焦糖、玫瑰荔枝、黑醋栗、香草、檸檬、黑巧克力。附燙金禮盒與提袋，適合送禮。",
    ingredients: "杏仁粉、各式風味內餡", allergens: "蛋、奶、堅果", keep: "冷藏 5 日"
  },
  {
    id: "matcha", cat: "drink",
    name: "宇治抹茶歐蕾", fr: "Matcha Latte", price: 160, photo: "1766426910014-63a302fa137e",
    desc: "京都宇治石臼抹茶，甘醇回甘。可選燕麥奶。",
    detail: "使用京都宇治石臼研磨抹茶，以竹筅刷出細緻泡沫後注入鮮乳。可選擇燕麥奶（+NT$ 20）。",
    ingredients: "宇治抹茶、鮮乳", allergens: "奶", keep: "—"
  },
  {
    id: "latte", cat: "drink",
    name: "ÉCLAT 拿鐵", fr: "Café Latte", price: 150, photo: "1541167760496-1628856ab772",
    desc: "自家配方深焙豆，帶有可可與焦糖尾韻。",
    detail: "以巴西與瓜地馬拉豆調配的自家配方深焙豆，萃取出帶有可可與焦糖香氣的濃縮咖啡，搭配綿密奶泡。可選燕麥奶（+NT$ 20）。",
    ingredients: "配方咖啡豆、鮮乳", allergens: "奶", keep: "—"
  },
  {
    id: "filtre", cat: "drink",
    name: "手沖單品咖啡", fr: "Café Filtre", price: 180, photo: "1759259639356-7c6e74eed1ec",
    desc: "每週精選莊園豆，依甜點推薦搭配。",
    detail: "每週更換兩款莊園豆，咖啡師會依您選擇的甜點推薦搭配。本週：衣索比亞 耶加雪菲 / 哥倫比亞 慧蘭。",
    ingredients: "單品咖啡豆", allergens: "—", keep: "—"
  }
];

/* ---------- 換頁轉場 ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const url = new URL(a.href, location.href);
  const samePage = url.pathname === location.pathname;
  if (url.origin !== location.origin || samePage || !url.pathname.endsWith(".html")) return;
  e.preventDefault();
  document.body.classList.add("is-leaving");
  setTimeout(() => (location.href = a.href), 420);
});
window.addEventListener("pageshow", (e) => e.persisted && document.body.classList.remove("is-leaving"));

/* ---------- 導覽列 ---------- */
const nav = $("#nav");
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");
const toTop = $("#toTop");
const progress = $(".progress");
const parallax = $(".page-hero__bg img");

const onScroll = () => {
  const y = window.scrollY;
  nav?.classList.toggle("is-scrolled", y > 10);
  toTop?.classList.toggle("is-visible", y > 700);
  if (parallax && y < window.innerHeight) parallax.style.transform = `translateY(${y * -0.15}px)`;
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const setMenu = (open) => {
  navToggle.classList.toggle("is-open", open);
  navMenu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
};
navToggle?.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
$$("a", navMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && navMenu && setMenu(false));

/* ---------- 提示訊息 ---------- */
const toast = (text) => {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.textContent = text;
  el.classList.add("is-visible");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("is-visible"), 2600);
};

/* ---------- 菜單頁：渲染卡片 ---------- */
const menuGrid = $("#menuGrid");
if (menuGrid) {
  menuGrid.innerHTML = MENU.map(
    (m) => `
    <article class="card reveal" data-category="${m.cat}">
      <button class="card__img" data-open="${m.id}" aria-label="查看 ${m.name} 詳細介紹">
        <img src="${img(m.photo)}" alt="${m.name}" loading="lazy">
        ${m.tag ? `<span class="tag${m.hot ? " tag--hot" : ""}">${m.tag}</span>` : ""}
        <span class="quick">查看詳情</span>
      </button>
      <div class="card__body">
        <p class="card__fr">${m.fr}</p>
        <div class="card__title"><h3>${m.name}</h3><span class="price">NT$ ${m.price}</span></div>
        <p class="card__desc">${m.desc}</p>
        <div class="card__actions">
          <button class="card__btn" data-open="${m.id}">詳細介紹</button>
          ${m.cat !== "drink" ? `<a class="card__btn card__btn--arrow" href="contact.html?item=${encodeURIComponent(m.name)}#order">預訂</a>` : ""}
        </div>
      </div>
    </article>`
  ).join("");
}

/* ---------- 商品詳情彈窗 ---------- */
const modal = $("#productModal");
if (modal) {
  const open = (id) => {
    const m = MENU.find((x) => x.id === id);
    if (!m) return;
    $(".modal__img img", modal).src = img(m.photo, 900, 1000);
    $(".modal__img img", modal).alt = m.name;
    $("[data-m=fr]", modal).textContent = m.fr;
    $("[data-m=name]", modal).textContent = m.name;
    $("[data-m=price]", modal).textContent = `NT$ ${m.price}`;
    $("[data-m=detail]", modal).textContent = m.detail;
    $("[data-m=ingredients]", modal).textContent = m.ingredients;
    $("[data-m=allergens]", modal).textContent = m.allergens;
    $("[data-m=keep]", modal).textContent = m.keep;
    const order = $("[data-m=order]", modal);
    order.hidden = m.cat === "drink";
    order.href = `contact.html?item=${encodeURIComponent(m.name)}#order`;
    modal.showModal();
  };
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open]");
    if (trigger) open(trigger.dataset.open);
  });
  $(".modal__close", modal).addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => e.target === modal && modal.close());
}

/* ---------- 分類篩選（菜單、日誌） ---------- */
$$(".tabs[data-target]").forEach((tabs) => {
  const target = $(tabs.dataset.target);
  $$(".tab", tabs).forEach((tab) =>
    tab.addEventListener("click", () => {
      $$(".tab", tabs).forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      const filter = tab.dataset.filter;
      $$("[data-category]", target).forEach((item) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-filtered-out", !show);
        if (show) item.classList.add("is-visible");
      });
    })
  );
});

/* ---------- 捲動淡入 ---------- */
const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.08}s`;
  revealObserver.observe(el);
});

/* ---------- 首頁：聖誕禮盒倒數 ---------- */
const countdown = $("#countdown");
if (countdown) {
  const end = new Date(countdown.dataset.end);
  const tick = () => {
    const diff = Math.max(0, end - new Date());
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    const s = Math.floor((diff % 6e4) / 1e3);
    [d, h, m, s].forEach((v, i) => (countdown.children[i].querySelector("strong").textContent = String(v).padStart(2, "0")));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- 蛋糕頁：尺寸切換 ---------- */
$$(".cake-card").forEach((card) => {
  const priceEl = $(".price", card);
  const orderLink = $("[data-order]", card);
  const name = card.dataset.name;
  $$(".size-btn", card).forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".size-btn", card).forEach((b) => b.classList.toggle("is-active", b === btn));
      priceEl.classList.add("is-changing");
      setTimeout(() => {
        priceEl.textContent = `NT$ ${Number(btn.dataset.price).toLocaleString()}`;
        priceEl.classList.remove("is-changing");
      }, 180);
      orderLink.href = `contact.html?item=${encodeURIComponent(name)}&size=${encodeURIComponent(btn.dataset.size)}#order`;
    })
  );
  $(".size-btn.is-active", card)?.click();
});

/* ---------- 門市頁：營業狀態與今日標示 ---------- */
const openStatus = $("#openStatus");
if (openStatus) {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const isOpen = day !== 1 && mins >= 720 && mins < 1200;
  openStatus.classList.toggle("is-open", isOpen);
  openStatus.textContent = isOpen ? "營業中・今日 20:00 打烊" : day === 1 ? "今日公休" : "目前休息中・營業時間 12:00 – 20:00";
  $(`.hours tr[data-day="${day}"]`)?.classList.add("is-today");
}

/* ---------- 預訂表單 ---------- */
const form = $("#orderForm");
if (form) {
  const msg = $("#formMsg");
  const itemSelect = $("#itemSelect");
  const sizeSelect = $("#sizeSelect");
  const pickupDate = $("#pickupDate");

  const pad = (n) => String(n).padStart(2, "0");
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  pickupDate.min = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`;

  const setOption = (select, value) => {
    if (!value) return;
    if (![...select.options].some((o) => o.value === value)) select.add(new Option(value, value));
    select.value = value;
  };
  const params = new URLSearchParams(location.search);
  setOption(itemSelect, params.get("item"));
  setOption(sizeSelect, params.get("size"));
  if (params.get("item")) {
    form.classList.add("is-highlight");
    toast(`已為您選擇「${params.get("item")}」`);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    $$("[required]", form).forEach((field) => {
      const target = field.type === "checkbox" ? field.closest("label") : field;
      const ok = field.type === "checkbox" ? field.checked : field.checkValidity();
      target.classList.toggle("is-invalid", !ok);
      if (!ok) valid = false;
    });

    if (pickupDate.value && new Date(`${pickupDate.value}T00:00`).getDay() === 1) {
      pickupDate.classList.add("is-invalid");
      msg.textContent = "週一為公休日，請選擇其他取貨日期。";
      msg.className = "form__msg is-error";
      return;
    }

    const isWhole = /吋|人份|雙層/.test(sizeSelect.value) || itemSelect.value === "客製化蛋糕";
    if (isWhole && pickupDate.value) {
      const limit = new Date();
      limit.setHours(0, 0, 0, 0);
      limit.setDate(limit.getDate() + 3);
      if (new Date(`${pickupDate.value}T00:00`) < limit) {
        pickupDate.classList.add("is-invalid");
        msg.textContent = "整模蛋糕需於 3 天前預訂，請選擇較晚的取貨日期。";
        msg.className = "form__msg is-error";
        return;
      }
    }

    if (!valid) {
      msg.textContent = "請確認標示 * 的欄位皆已正確填寫。";
      msg.className = "form__msg is-error";
      return;
    }

    msg.textContent = `${form.elements.name.value.trim()} 您好，感謝您的預訂！我們將於 24 小時內與您聯繫確認。`;
    msg.className = "form__msg is-success";
    form.reset();
  });

  form.addEventListener("input", (e) => {
    const target = e.target.type === "checkbox" ? e.target.closest("label") : e.target;
    target.classList.remove("is-invalid");
  });
}

/* ---------- FAQ：一次只展開一題 ---------- */
$$(".faq details").forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open) $$(".faq details").forEach((o) => o !== d && (o.open = false));
  })
);

/* ---------- 尚未上線的文章 ---------- */
$$("[data-soon]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    toast("文章撰寫中，敬請期待");
  })
);

/* ---------- 文章分享 ---------- */
$("[data-copy]")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    toast("已複製文章連結");
  } catch {
    toast("無法複製，請手動複製網址");
  }
});

/* ---------- 電子報 ---------- */
$("#newsletter")?.addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("訂閱成功，謝謝您！");
});

$("#year") && ($("#year").textContent = new Date().getFullYear());

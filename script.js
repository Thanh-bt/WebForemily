(function () {
  "use strict";

  // =========================================================================
  // 1. DỮ LIỆU MẶC ĐỊNH (SẢN PHẨM, DANH MỤC, CẤU HÌNH, SONG NGỮ VI / EN)
  // =========================================================================
  const DEFAULT_PRODUCTS = [
    {
      id: "ef-01",
      name: { vi: "Thăn Ngoại Bò Wagyu A5 Miyazaki", en: "Miyazaki A5 Wagyu Striploin" },
      category: "beef",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 3200000,
      oldPrice: 3500000,
      stock: 12,
      image: "",
      desc: {
        vi: "Vân mỡ cẩm thạch BMS 10-12 tan chảy, cắt steak chuẩn độ dày 2.5cm.",
        en: "BMS 10-12 marbling, custom cut 2.5cm steak."
      }
    },
    {
      id: "ef-02",
      name: { vi: "Cá Hồi Na Uy Sashimi Cắt Khay", en: "Norwegian Sashimi Salmon Tray" },
      category: "seafood",
      origin: "Na Uy",
      sellMode: "tray",
      packLabel: "Khay 300g",
      price: 340000,
      oldPrice: null,
      stock: 20,
      image: "",
      desc: {
        vi: "Phi lê cá hồi tươi ướp lạnh chuẩn Sashimi, đóng khay hút chân không 300g.",
        en: "Sashimi-grade fresh salmon fillet, vacuum-sealed 300g tray."
      }
    },
    {
      id: "ef-03",
      name: { vi: "Thăn Nội Bò Mỹ USDA Prime Tenderloin", en: "USDA Prime Beef Tenderloin" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 1650000,
      oldPrice: 1850000,
      stock: 15,
      image: "",
      desc: {
        vi: "Phần thịt mềm nhất của con bò Mỹ ngũ cốc, lý tưởng cho áp chảo Rossini.",
        en: "Tenderest cut of grain-fed US Prime beef, ideal for pan-seared steak."
      }
    },
    {
      id: "ef-04",
      name: { vi: "Chả Giò Nấm Truffle Chay Thủ Công", en: "Artisanal Truffle Mushroom Vegan Rolls" },
      category: "vegetarian",
      origin: "Việt Nam",
      sellMode: "fixed",
      packLabel: "Hộp 500g (12 cuốn)",
      price: 185000,
      oldPrice: null,
      stock: 25,
      image: "",
      desc: {
        vi: "Nấm hương rừng, nấm đùi gà kết hợp dầu nấm Truffle đen, giòn rụm tự nhiên.",
        en: "Forest shiitake & king oyster mushrooms infused with black truffle oil."
      }
    },
    {
      id: "ef-05",
      name: { vi: "Set Bò Lúc Lắc Sốt Tiêu Đen Ướp Sẵn", en: "Marinated Black Pepper Shaking Beef Kit" },
      category: "ready-to-cook",
      origin: "Úc",
      sellMode: "tray",
      packLabel: "Khay 450g",
      price: 295000,
      oldPrice: 330000,
      stock: 18,
      image: "",
      desc: {
        vi: "Thăn vai bò Úc cắt vuông 2cm, kèm gói sốt tiêu đen Phú Quốc & bơ lạt.",
        en: "Diced Australian chuck roll with Phu Quoc black pepper sauce & butter."
      }
    },
    {
      id: "ef-06",
      name: { vi: "Cá Tuyết Đen Đại Tây Dương Phi Lê", en: "Atlantic Black Cod Fillet" },
      category: "seafood",
      origin: "Na Uy",
      sellMode: "fixed",
      packLabel: "Miếng 250g",
      price: 420000,
      oldPrice: null,
      stock: 14,
      image: "",
      desc: {
        vi: "Thịt cá trắng ngần, béo ngậy giàu Omega-3, hút chân không từng miếng 250g.",
        en: "Snow-white flaky fillet rich in Omega-3, individually vacuum-packed 250g."
      }
    }
  ];

  const CATEGORIES = [
    { id: "all", vi: "Tất cả sản phẩm", en: "All Products" },
    { id: "seafood", vi: "Seafood", en: "Seafood" },
    { id: "beef", vi: "Thịt Bò", en: "Premium Beef" },
    { id: "vegetarian", vi: "Thực phẩm chay", en: "Vegetarian Food" },
    { id: "ready-to-cook", vi: "Ready to cook", en: "Ready to Cook" }
  ];

  const CUT_OPTIONS = {
    vi: [
      "Không (Giữ nguyên khối / nguyên con)",
      "Cắt lát Steak dày 2.5cm",
      "Thái lát mỏng (Lẩu / Nướng)",
      "Phi lê Sashimi rút xương"
    ],
    en: [
      "None (Keep whole)",
      "Steak cut (2.5cm thick)",
      "Thinly sliced (Hotpot / BBQ)",
      "Deboned Sashimi fillet"
    ]
  };

  const DEFAULT_SETTINGS = {
    storeName: "Emily Food",
    storeAddress: "Số 18 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP.HCM",
    storeHotline: "028 3744 2565",
    storeHours: "08:00 – 19:00 (Thứ 2 – Chủ Nhật)",
    mgrZalo: "0909123456",
    mgrEmail: "quanly@emilyfood.vn",
    mgrPassword: "admin123",
    storageMode: "local", // "local" | "firebase" | "server_api"
    firebaseConfigJson: "",
    serverApiUrl: ""
  };

  const I18N = {
    vi: {
      nav_home: "Trang chủ",
      nav_products: "Sản phẩm",
      nav_categories: "Danh mục",
      nav_quality: "Chất lượng",
      cart_btn: "Giỏ hàng",
      search_placeholder: "Tìm Wagyu, Cá hồi, Đồ chay...",
      mobile_filter_btn: "Danh mục & Bộ lọc sản phẩm",
      sidebar_cart_title: "Giỏ Hàng Của Bạn",
      cart_subtotal: "Tạm tính:",
      sidebar_checkout_btn: "Xem giỏ & Đặt hàng",
      sidebar_cat_title: "Danh Mục Sản Phẩm",
      sidebar_price_title: "Lọc Khoảng Giá",
      price_label: "Mức tối đa:",
      btn_filter: "Áp dụng lọc",
      btn_reset: "Đặt lại",
      sort_label: "Sắp xếp:",
      sort_default: "Mặc định / Nổi bật",
      sort_price_asc: "Giá: Thấp đến Cao",
      sort_price_desc: "Giá: Cao đến Thấp",
      empty_title: "Không tìm thấy sản phẩm phù hợp",
      empty_desc: "Vui lòng thử nới rộng khoảng giá, xóa từ khóa tìm kiếm hoặc chọn danh mục khác.",
      btn_view_all: "Xem tất cả sản phẩm",
      modal_weight_label: "1. Chọn khối lượng muốn mua:",
      modal_cut_label: "2. Yêu cầu sơ chế (Miễn phí):",
      btn_add_cart: "Thêm vào giỏ hàng",
      checkout_heading: "Thông Tin Giao Nhận Chuẩn Lạnh",
      deliv_express: "⚡ Giao hỏa tốc 2H",
      deliv_pickup: "🏪 Nhận tại cửa hàng",
      pay_label: "Phương thức thanh toán:",
      cold_pack_label: "Đóng gói túi giữ nhiệt & đá gel:",
      free_label: "Miễn phí",
      total_label: "Tổng thanh toán:",
      btn_confirm_order: "Xác nhận đặt hàng"
    },
    en: {
      nav_home: "Home",
      nav_products: "Products",
      nav_categories: "Categories",
      nav_quality: "Quality",
      cart_btn: "Cart",
      search_placeholder: "Search Wagyu, Salmon, Vegan...",
      mobile_filter_btn: "Categories & Product Filters",
      sidebar_cart_title: "Your Cart",
      cart_subtotal: "Subtotal:",
      sidebar_checkout_btn: "View Cart & Checkout",
      sidebar_cat_title: "Product Categories",
      sidebar_price_title: "Price Filter",
      price_label: "Max price:",
      btn_filter: "Apply Filter",
      btn_reset: "Reset",
      sort_label: "Sort by:",
      sort_default: "Featured",
      sort_price_asc: "Price: Low to High",
      sort_price_desc: "Price: High to Low",
      empty_title: "No matching products found",
      empty_desc: "Please widen your price range, clear search keywords, or choose another category.",
      btn_view_all: "View all products",
      modal_weight_label: "1. Select weight to purchase:",
      modal_cut_label: "2. Preparation request (Free):",
      btn_add_cart: "Add to Cart",
      checkout_heading: "Cold-Chain Delivery Information",
      deliv_express: "⚡ 2H Express Delivery",
      deliv_pickup: "🏪 Store Pickup",
      pay_label: "Payment method:",
      cold_pack_label: "Thermal bag & gel ice pack:",
      free_label: "Free",
      total_label: "Total payment:",
      btn_confirm_order: "Confirm Order"
    }
  };

  // =========================================================================
  // 2. QUẢN LÝ TRẠNG THÁI & LƯU TRỮ TỰ ĐỘNG (LOCAL / FIREBASE / SERVER API)
  // =========================================================================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      const parsed = JSON.parse(raw);
      return parsed !== null ? parsed : JSON.parse(JSON.stringify(fallback));
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  let settings = Object.assign({}, DEFAULT_SETTINGS, loadJSON("emily_food_settings", {}));
  let products = loadJSON("emily_food_products", DEFAULT_PRODUCTS);
  let orders = loadJSON("emily_food_orders", []);
  let cart = loadJSON("emily_food_cart", []);
  let firestoreDb = null;

  const state = {
    lang: localStorage.getItem("emily_food_lang") || "vi",
    category: "all",
    search: "",
    maxPrice: 5000000,
    sort: "default",
    deliveryMode: "express",
    isManagerLoggedIn: sessionStorage.getItem("ef_mgr_auth") === "1",
    mgrTab: "inventory",
    mgrOrderFilter: "all",
    modalProductId: null,
    modalWeight: 0.5,
    modalQty: 1,
    restockProductId: null,
    newProdImageData: ""
  };

  function initCloudStorageIfConfigured() {
    if (settings.storageMode === "firebase" && settings.firebaseConfigJson && typeof firebase !== "undefined") {
      try {
        const cfg = JSON.parse(settings.firebaseConfigJson);
        if (!firebase.apps.length) {
          firebase.initializeApp(cfg);
        }
        firestoreDb = firebase.firestore();

        // Đồng bộ sản phẩm thời gian thực
        firestoreDb.collection("products").onSnapshot((snap) => {
          if (!snap.empty) {
            products = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            localStorage.setItem("emily_food_products", JSON.stringify(products));
            renderCategories();
            renderProducts();
            renderManagerAll();
          }
        });

        // Đồng bộ đơn hàng thời gian thực
        firestoreDb.collection("orders").onSnapshot((snap) => {
          orders = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          localStorage.setItem("emily_food_orders", JSON.stringify(orders));
          renderManagerAll();
        });
      } catch (err) {
        console.warn("Cấu hình Firebase chưa hợp lệ, dùng localStorage dự phòng:", err);
      }
    } else if (settings.storageMode === "server_api" && settings.serverApiUrl) {
      fetch(settings.serverApiUrl)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data && Array.isArray(data.products)) {
            products = data.products;
            localStorage.setItem("emily_food_products", JSON.stringify(products));
            renderCategories();
            renderProducts();
          }
          if (data && Array.isArray(data.orders)) {
            orders = data.orders;
            localStorage.setItem("emily_food_orders", JSON.stringify(orders));
          }
          renderManagerAll();
        })
        .catch(err => console.warn("Không thể kết nối Server API, dùng localStorage:", err));
    }
  }

  async function persistAllStoreData() {
    localStorage.setItem("emily_food_products", JSON.stringify(products));
    localStorage.setItem("emily_food_orders", JSON.stringify(orders));
    localStorage.setItem("emily_food_settings", JSON.stringify(settings));

    if (settings.storageMode === "firebase" && firestoreDb) {
      try {
        const batch = firestoreDb.batch();
        products.forEach(p => {
          batch.set(firestoreDb.collection("products").doc(String(p.id)), p);
        });
        orders.forEach(o => {
          batch.set(firestoreDb.collection("orders").doc(String(o.id)), o);
        });
        batch.set(firestoreDb.collection("settings").doc("store_config"), settings);
        await batch.commit();
      } catch (err) {
        console.error("Lỗi đồng bộ Firebase:", err);
      }
    } else if (settings.storageMode === "server_api" && settings.serverApiUrl) {
      try {
        await fetch(settings.serverApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ products, orders, settings })
        });
      } catch (err) {
        console.error("Lỗi gửi dữ liệu lên Server API:", err);
      }
    }
  }

  function saveCart() {
    localStorage.setItem("emily_food_cart", JSON.stringify(cart));
  }

  // =========================================================================
  // 3. CÁC HÀM TIỆN ÍCH HIỂN THỊ
  // =========================================================================
  function formatVND(num) {
    return Number(num || 0).toLocaleString("vi-VN") + " ₫";
  }

  function showToast(msg) {
    let container = document.getElementById("toast-container") || document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function getProductUnitText(prod, lang = state.lang) {
    if (prod.sellMode === "tray") {
      return prod.packLabel ? `/ ${prod.packLabel}` : (lang === "vi" ? "/ khay" : "/ tray");
    }
    if (prod.sellMode === "fixed") {
      return prod.packLabel ? `/ ${prod.packLabel}` : (lang === "vi" ? "/ gói cố định" : "/ fixed pack");
    }
    return "/ kg";
  }

  function getStockUnitLabel(prod) {
    if (prod.sellMode === "tray") return "khay";
    if (prod.sellMode === "fixed") return "gói/đv";
    return "KG";
  }

  function getCategoryLabel(catId) {
    const found = CATEGORIES.find(c => c.id === catId);
    return found ? found[state.lang] : catId;
  }

  function formatWeightLabel(kg, lang = state.lang) {
    const val = Number(kg);
    if (val < 1) {
      return `${Math.round(val * 1000)}g (${val} kg)`;
    }
    return lang === "vi" ? `${val} kg` : `${val} kg`;
  }

  function renderProductVisualHTML(prod, large = false) {
    const title = prod.name[state.lang] || prod.name.vi || "";
    if (prod.image && prod.image.trim() !== "") {
      const cls = large ? "modal-real-img" : "product-real-img";
      return `<img src="${prod.image}" alt="${title}" class="${cls}" loading="lazy" />`;
    }
    const isSea = prod.category === "seafood";
    const icon = isSea ? "🐟" : (prod.category === "vegetarian" ? "🌿" : (prod.category === "ready-to-cook" ? "🍳" : "🥩"));
    const sellBadge = prod.sellMode === "tray"
      ? `📦 ${prod.packLabel || (state.lang === "vi" ? "Theo khay" : "By tray")}`
      : (prod.sellMode === "fixed"
        ? `⚖️ ${prod.packLabel || (state.lang === "vi" ? "Cố định" : "Fixed pack")}`
        : (state.lang === "vi" ? "🔪 Cắt theo yêu cầu" : "🔪 Custom cut"));

    return `
      <div style="padding:0 18px;text-align:center;">
        <div style="font-size:${large ? "54px" : "38px"};margin-bottom:6px;">${icon}</div>
        <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${sellBadge}</div>
      </div>
    `;
  }

  // =========================================================================
  // 4. ĐỒNG BỘ THÔNG TIN CỬA HÀNG & NGÔN NGỮ
  // =========================================================================
  function syncStoreSettingsToDOM() {
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };

    setText("top-hours-text", settings.storeHours);
    setText("top-hotline-number", settings.storeHotline);
    const hotlineAnchor = document.getElementById("top-hotline-anchor");
    if (hotlineAnchor) hotlineAnchor.href = "tel:" + settings.storeHotline.replace(/\s+/g, "");

    setText("header-store-name", settings.storeName);
    setText("footer-store-name", settings.storeName);
    setText("footer-copy-name", settings.storeName);
    setText("footer-store-address", settings.storeAddress);
    setText("footer-store-hotline", settings.storeHotline);
    setText("footer-store-hours", settings.storeHours);

    setText("pickup-single-name", settings.storeName);
    setText("pickup-single-address", settings.storeAddress);
    setText("pickup-single-hours", settings.storeHours);

    setVal("cfg-store-name", settings.storeName);
    setVal("cfg-store-address", settings.storeAddress);
    setVal("cfg-store-hotline", settings.storeHotline);
    setVal("cfg-store-hours", settings.storeHours);
    setVal("cfg-mgr-zalo", settings.mgrZalo);
    setVal("cfg-mgr-email", settings.mgrEmail);
    setVal("cfg-mgr-password", settings.mgrPassword);
    setVal("cfg-storage-mode", settings.storageMode || "local");
    setVal("cfg-firebase-json", settings.firebaseConfigJson || "");
    setVal("cfg-server-api-url", settings.serverApiUrl || "");

    toggleStorageConfigFields(settings.storageMode || "local");
  }

  function toggleStorageConfigFields(mode) {
    document.getElementById("cfg-firebase-wrap")?.classList.toggle("hidden", mode !== "firebase");
    document.getElementById("cfg-server-api-wrap")?.classList.toggle("hidden", mode !== "server_api");
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("emily_food_lang", lang);
    document.getElementById("lang-btn-vi")?.classList.toggle("active", lang === "vi");
    document.getElementById("lang-btn-en")?.classList.toggle("active", lang === "en");

    const dict = I18N[lang] || I18N.vi;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });

    renderCategories();
    renderProducts();
    renderCart();
  }

  // =========================================================================
  // 5. GIAO DIỆN KHÁCH HÀNG (ĐÃ ẨN HOÀN TOÀN TRẠNG THÁI TỒN KHO)
  // =========================================================================
  function renderCategories() {
    const listEl = document.getElementById("sidebar-category-list");
    if (!listEl) return;

    listEl.innerHTML = CATEGORIES.map(cat => {
      const count = cat.id === "all"
        ? products.length
        : products.filter(p => p.category === cat.id).length;
      const isActive = state.category === cat.id;
      return `
        <li>
          <button type="button" class="cat-filter-btn ${isActive ? "active" : ""}" data-action="select-category" data-category="${cat.id}">
            <span>${cat[state.lang]}</span>
            <span class="cat-count">${count}</span>
          </button>
        </li>
      `;
    }).join("");
  }

  function getFilteredProducts() {
    let list = products.filter(p => {
      if (state.category !== "all" && p.category !== state.category) {
        return false;
      }
      if (p.price > state.maxPrice) return false;

      if (state.search) {
        const kw = state.search.toLowerCase();
        const matchVi = (p.name.vi || "").toLowerCase().includes(kw);
        const matchEn = (p.name.en || "").toLowerCase().includes(kw);
        const matchOrigin = (p.origin || "").toLowerCase().includes(kw);
        if (!matchVi && !matchEn && !matchOrigin) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const emptyBox = document.getElementById("empty-products-box");
    const countLabel = document.getElementById("results-count-label");
    if (!grid) return;

    const filtered = getFilteredProducts();
    if (countLabel) {
      countLabel.textContent = state.lang === "vi"
        ? `Hiển thị ${filtered.length} trên ${products.length} sản phẩm`
        : `Showing ${filtered.length} of ${products.length} products`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyBox?.classList.remove("hidden");
      return;
    }
    emptyBox?.classList.add("hidden");

    grid.innerHTML = filtered.map(prod => {
      const isSea = prod.category === "seafood";
      const unitText = getProductUnitText(prod, state.lang);
      const discountPct = prod.oldPrice && prod.oldPrice > prod.price
        ? Math.round((1 - prod.price / prod.oldPrice) * 100)
        : 0;

      // Lưu ý: Không hiển thị stock-pill ("Còn trong kho" / "Sẵn kho") trên giao diện khách hàng
      return `
        <article class="product-card">
          <div class="product-visual-box ${isSea ? "sea-theme" : ""}" data-action="open-product-modal" data-id="${prod.id}">
            <div class="product-badges-top">
              <span class="badge-origin">${prod.origin}</span>
              ${discountPct > 0 ? `<span class="badge-sale">-${discountPct}%</span>` : ""}
            </div>
            ${renderProductVisualHTML(prod, false)}
          </div>

          <div class="product-body">
            <div>
              <div class="product-cat-label ${isSea ? "sea" : ""}">${getCategoryLabel(prod.category)}</div>
              <h3 class="product-title" data-action="open-product-modal" data-id="${prod.id}">
                ${prod.name[state.lang] || prod.name.vi}
              </h3>
              <p class="product-excerpt">${prod.desc[state.lang] || prod.desc.vi || ""}</p>
            </div>

            <div>
              <div class="product-price-row">
                <span class="price-current ${isSea ? "sea" : ""}">${formatVND(prod.price)}</span>
                <span class="price-unit">${unitText}</span>
                ${prod.oldPrice ? `<span class="price-old">${formatVND(prod.oldPrice)}</span>` : ""}
              </div>

              <div class="product-card-actions" style="margin-top:10px;">
                <button type="button" class="btn-card-add ${isSea ? "sea" : ""}" data-action="quick-add" data-id="${prod.id}">
                  ${state.lang === "vi" ? "+ Thêm nhanh" : "+ Quick Add"}
                </button>
                <button type="button" class="btn-card-custom" data-action="open-product-modal" data-id="${prod.id}">
                  ${prod.sellMode === "weight"
                    ? (state.lang === "vi" ? "Chọn khối lượng" : "Select weight")
                    : (state.lang === "vi" ? "Tùy chọn" : "Options")}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function updateModalLiveSubtotal() {
    const prod = products.find(p => p.id === state.modalProductId);
    if (!prod) return;

    const factor = prod.sellMode === "weight" ? state.modalWeight : 1;
    const subtotal = Math.round(prod.price * factor * state.modalQty);

    const subEl = document.getElementById("modal-live-subtotal");
    if (subEl) subEl.textContent = formatVND(subtotal);

    const gramEl = document.getElementById("modal-weight-gram-hint");
    if (gramEl && prod.sellMode === "weight") {
      gramEl.textContent = `= ${Math.round(state.modalWeight * 1000)}g`;
    }
  }

  function openProductModal(productId) {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    state.modalProductId = prod.id;
    state.modalQty = 1;

    const titleEl = document.getElementById("modal-product-title");
    const backdrop = titleEl?.closest(".modal-backdrop");
    if (!backdrop) return;

    const originTag = document.getElementById("modal-origin-tag");
    if (originTag) originTag.textContent = `${prod.origin} • ${getCategoryLabel(prod.category)}`;

    const artworkBox = document.getElementById("modal-product-artwork");
    if (artworkBox) artworkBox.innerHTML = renderProductVisualHTML(prod, true);

    titleEl.textContent = prod.name[state.lang] || prod.name.vi;
    document.getElementById("modal-unit-price").textContent = `${formatVND(prod.price)} ${getProductUnitText(prod)}`;

    const oldPriceEl = document.getElementById("modal-old-price");
    if (oldPriceEl) {
      if (prod.oldPrice) {
        oldPriceEl.textContent = formatVND(prod.oldPrice);
        oldPriceEl.classList.remove("hidden");
      } else {
        oldPriceEl.classList.add("hidden");
      }
    }

    document.getElementById("modal-product-desc").textContent = prod.desc[state.lang] || prod.desc.vi || "";
    const qtyEl = document.getElementById("modal-qty-display");
    if (qtyEl) qtyEl.textContent = "1";
    const noteEl = document.getElementById("modal-butcher-note");
    if (noteEl) noteEl.value = "";

    // Cấu hình chọn khối lượng (Thanh trượt + Nhập trực tiếp số kg cho hàng bán theo cân)
    const weightGrid = backdrop.querySelector(".weight-options-grid");
    const weightLabel = backdrop.querySelector('[data-i18n="modal_weight_label"]');

    if (prod.sellMode === "tray" || prod.sellMode === "fixed") {
      state.modalWeight = 1;
      if (weightLabel) {
        weightLabel.textContent = prod.sellMode === "tray"
          ? (state.lang === "vi" ? "1. Quy cách đóng khay sẵn:" : "1. Pre-packed tray specification:")
          : (state.lang === "vi" ? "1. Quy cách khối lượng cố định:" : "1. Fixed pack specification:");
      }
      if (weightGrid) {
        weightGrid.innerHTML = `
          <div class="weight-option-btn active" style="grid-column: 1 / -1; cursor: default;">
            <div style="font-weight:700;font-size:13.5px;">${prod.packLabel || (prod.sellMode === "tray" ? "Khay tiêu chuẩn" : "Gói cố định")}</div>
            <div style="font-size:12px;color:var(--accent-wine);font-weight:600;">${formatVND(prod.price)} / ${state.lang === "vi" ? "đơn vị" : "unit"}</div>
          </div>
          <div style="grid-column: 1 / -1; display:flex; justify-content:space-between; align-items:center; background:var(--bg-soft); padding:8px 12px; border-radius:var(--radius-sm); font-size:13px;">
            <span>${state.lang === "vi" ? "Tạm tính:" : "Subtotal:"}</span>
            <strong id="modal-live-subtotal" style="color:var(--accent-wine);font-size:15px;">${formatVND(prod.price)}</strong>
          </div>
        `;
      }
    } else {
      state.modalWeight = 0.5;
      if (weightLabel) {
        weightLabel.textContent = state.lang === "vi"
          ? "1. Chọn hoặc nhập khối lượng (kg):"
          : "1. Slide or enter weight (kg):";
      }
      if (weightGrid) {
        weightGrid.innerHTML = `
          <div style="grid-column: 1 / -1; display:flex; flex-direction:column; gap:10px; background:var(--bg-soft); padding:12px; border-radius:var(--radius-sm); border:1px solid var(--border-cream);">
            <div style="display:flex; align-items:center; gap:10px;">
              <input type="range" id="modal-weight-slider" min="0.1" max="5" step="0.05" value="0.5" data-action="modal-weight-slide" style="flex:1; accent-color:var(--accent-wine); cursor:pointer;" />
              <div style="display:flex; align-items:center; gap:4px; background:#fff; border:1px solid var(--border-cream); border-radius:8px; padding:4px 8px;">
                <input type="number" id="modal-weight-input" min="0.1" max="50" step="0.05" value="0.5" data-action="modal-weight-input" style="width:62px; border:none; outline:none; font-weight:700; font-size:14px; text-align:right; color:var(--text-charcoal);" />
                <span style="font-size:12.5px; font-weight:700; color:var(--text-muted);">kg</span>
              </div>
            </div>

            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn-outline" style="padding:4px 10px; font-size:12px;" data-action="select-modal-weight" data-weight="0.3">300g</button>
              <button type="button" class="btn-outline" style="padding:4px 10px; font-size:12px;" data-action="select-modal-weight" data-weight="0.5">500g</button>
              <button type="button" class="btn-outline" style="padding:4px 10px; font-size:12px;" data-action="select-modal-weight" data-weight="1">1.0 kg</button>
              <button type="button" class="btn-outline" style="padding:4px 10px; font-size:12px;" data-action="select-modal-weight" data-weight="1.5">1.5 kg</button>
              <button type="button" class="btn-outline" style="padding:4px 10px; font-size:12px;" data-action="select-modal-weight" data-weight="2">2.0 kg</button>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px dashed var(--border-cream); padding-top:8px; font-size:13px;">
              <span style="color:var(--text-muted);">${state.lang === "vi" ? "Quy đổi:" : "Converted:"} <strong id="modal-weight-gram-hint">= 500g</strong></span>
              <span>${state.lang === "vi" ? "Tạm tính:" : "Subtotal:"} <strong id="modal-live-subtotal" style="color:var(--accent-wine);font-size:15px;">${formatVND(prod.price * 0.5)}</strong></span>
            </div>
          </div>
        `;
      }
    }

    // Tùy chọn sơ chế: Luôn đặt "Không" lên đầu tiên
    const cutSelect = document.getElementById("modal-cut-select");
    if (cutSelect) {
      const cuts = CUT_OPTIONS[state.lang] || CUT_OPTIONS.vi;
      cutSelect.innerHTML = cuts.map((c, idx) => `<option value="${c}" ${idx === 0 ? "selected" : ""}>${c}</option>`).join("");
    }

    backdrop.classList.remove("hidden");
  }

  // =========================================================================
  // 6. GIỎ HÀNG & ĐẶT HÀNG (KHÔNG CHẶN KHÁCH KHI TỒN KHO = 0)
  // =========================================================================
  function addToCart(productId, weightFactor = 0.5, qty = 1, cutNote = "", butcherNote = "") {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const defaultNoneCut = (CUT_OPTIONS[state.lang] || CUT_OPTIONS.vi)[0];
    const resolvedCut = cutNote || defaultNoneCut;
    const actualFactor = prod.sellMode === "weight" ? Math.max(0.1, Number(weightFactor) || 0.5) : 1;
    const unitPrice = Math.round(prod.price * actualFactor);
    const specLabel = prod.sellMode === "weight"
      ? formatWeightLabel(actualFactor, state.lang)
      : (prod.packLabel || (prod.sellMode === "tray" ? "1 Khay" : "1 Gói cố định"));

    const existing = cart.find(
      item =>
        item.productId === productId &&
        item.specLabel === specLabel &&
        item.cutNote === resolvedCut &&
        (item.butcherNote || "") === (butcherNote || "")
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: "c-" + Date.now() + Math.random().toString(36).slice(2, 6),
        productId: prod.id,
        name: prod.name.vi,
        sellMode: prod.sellMode || "weight",
        weightFactor: actualFactor,
        specLabel,
        cutNote: resolvedCut,
        butcherNote,
        unitPrice,
        qty
      });
    }

    saveCart();
    renderCart();
    showToast(
      state.lang === "vi"
        ? `✓ Đã thêm "${prod.name.vi}" (${specLabel}) vào giỏ hàng!`
        : `✓ Added "${prod.name.en || prod.name.vi}" (${specLabel}) to cart!`
    );
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    const headerBadge = document.getElementById("header-cart-count");
    const sideBadge = document.getElementById("sidebar-cart-count");
    if (headerBadge) headerBadge.textContent = totalItems;
    if (sideBadge) sideBadge.textContent = totalItems;

    // Mini cart ở sidebar
    const sideList = document.getElementById("sidebar-cart-list");
    const sideFooter = document.getElementById("sidebar-cart-footer");
    const sideTotal = document.getElementById("sidebar-cart-total");

    if (sideList) {
      if (cart.length === 0) {
        sideList.innerHTML = `<p style="font-size:12.5px;color:var(--text-light);text-align:center;padding:12px 0;">${
          state.lang === "vi" ? "Giỏ hàng đang trống." : "Your cart is empty."
        }</p>`;
        sideFooter?.classList.add("hidden");
      } else {
        sideList.innerHTML = cart.map(item => `
          <div class="mini-cart-item">
            <div>
              <div style="font-weight:700;">${item.name}</div>
              <div style="font-size:11.5px;color:var(--text-muted);">${item.specLabel} × ${item.qty} = <strong>${formatVND(item.unitPrice * item.qty)}</strong></div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-key="${item.key}">✕</button>
          </div>
        `).join("");
        if (sideTotal) sideTotal.textContent = formatVND(totalAmount);
        sideFooter?.classList.remove("hidden");
      }
    }

    // Drawer giỏ hàng & thanh toán
    const drawerItems = document.getElementById("drawer-cart-items");
    const checkoutForm = document.getElementById("checkout-form");
    const grandTotal = document.getElementById("drawer-grand-total");

    if (drawerItems) {
      if (cart.length === 0) {
        drawerItems.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">${
          state.lang === "vi" ? "Chưa có sản phẩm nào trong giỏ hàng." : "No items in your cart yet."
        }</p>`;
        checkoutForm?.classList.add("hidden");
      } else {
        drawerItems.innerHTML = cart.map(item => `
          <div class="drawer-cart-item">
            <div style="flex:1;">
              <div style="font-weight:700;font-size:13.5px;">${item.name}</div>
              <div style="font-size:12px;color:var(--text-muted);">${item.specLabel} • ${item.cutNote}</div>
              ${item.butcherNote ? `<div style="font-size:11.5px;color:var(--accent-wine);">Ghi chú: ${item.butcherNote}</div>` : ""}
              <div style="font-weight:700;color:var(--accent-wine);font-size:13px;margin-top:4px;">
                ${formatVND(item.unitPrice)} × ${item.qty} = ${formatVND(item.unitPrice * item.qty)}
              </div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-key="${item.key}">✕</button>
          </div>
        `).join("");
        checkoutForm?.classList.remove("hidden");
        if (grandTotal) grandTotal.textContent = formatVND(totalAmount);
      }
    }
  }

  async function handleOrderSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderCode = "EF-" + String(Date.now()).slice(-6);
    const totalAmount = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);

    const newOrder = {
      id: orderCode,
      createdAt: new Date().toLocaleString("vi-VN"),
      customerName: document.getElementById("chk-name").value.trim(),
      customerPhone: document.getElementById("chk-phone").value.trim(),
      deliveryMode: state.deliveryMode,
      address: state.deliveryMode === "pickup"
        ? `Nhận tại cửa hàng (${settings.storeAddress})`
        : document.getElementById("chk-address").value.trim(),
      note: document.getElementById("chk-note").value.trim(),
      payment: document.getElementById("chk-payment").value,
      status: "new",
      items: JSON.parse(JSON.stringify(cart)),
      total: totalAmount
    };

    // Tự động trừ tồn kho nội bộ để quản trị viên theo dõi
    newOrder.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        const deduct = prod.sellMode === "weight" ? item.weightFactor * item.qty : item.qty;
        prod.stock = Math.max(0, Number((prod.stock - deduct).toFixed(2)));
      }
    });

    orders.unshift(newOrder);
    await persistAllStoreData();

    cart = [];
    saveCart();
    renderCart();
    renderProducts();
    renderManagerAll();

    const banner = document.getElementById("order-success-banner");
    if (banner) {
      document.getElementById("order-ok-code").textContent = `Mã đơn hàng: ${orderCode}`;
      document.getElementById("order-ok-summary").textContent =
        `Cảm ơn ${newOrder.customerName}! Tổng thanh toán ${formatVND(totalAmount)} (${newOrder.payment}). Bộ phận sơ chế Emily Food đang chuẩn bị đơn hàng cho bạn.`;
      banner.classList.remove("hidden");
    }
    e.target.reset();
  }

  // =========================================================================
  // 7. CỔNG QUẢN TRỊ NỘI BỘ (#/quan-ly): KHO HÀNG, ẢNH SP, ĐƠN HÀNG & SERVER
  // =========================================================================
  function switchToManagerPortal(show) {
    const mgrHeader = document.querySelector(".manager-topbar");
    const mgrShell = mgrHeader?.closest(".manager-portal-shell") || mgrHeader?.parentElement;
    const storeParts = document.querySelectorAll(
      ".top-utility-bar, .main-header, .hero-section, #shop-section, #quality-commitments, .main-footer"
    );

    if (show) {
      storeParts.forEach(el => el.classList.add("hidden"));
      if (mgrShell) mgrShell.classList.remove("hidden");
      window.location.hash = "#/quan-ly";
      renderManagerAll();
    } else {
      if (mgrShell) mgrShell.classList.add("hidden");
      storeParts.forEach(el => el.classList.remove("hidden"));
      if (window.location.hash === "#/quan-ly") {
        history.replaceState(null, "", window.location.pathname);
      }
    }
  }

  function handleSellModeChange(mode) {
    const packWrap = document.getElementById("new-prod-pack-wrap");
    const packTitle = document.getElementById("new-prod-pack-title");
    const packInput = document.getElementById("new-prod-pack-label");
    const priceLabel = document.getElementById("new-prod-price-label");
    const stockLabel = document.getElementById("new-prod-stock-label");
    const stockInput = document.getElementById("new-prod-stock");
    if (!packWrap) return;

    if (mode === "weight") {
      packWrap.classList.add("hidden");
      if (packInput) packInput.required = false;
      if (priceLabel) priceLabel.textContent = "Giá bán / KG (₫) *";
      if (stockLabel) stockLabel.textContent = "Tồn kho ban đầu (KG) *";
      if (stockInput) stockInput.step = "0.5";
    } else if (mode === "tray") {
      packWrap.classList.remove("hidden");
      if (packInput) {
        packInput.required = true;
        packInput.placeholder = "VD: Khay 300g, Khay 500g...";
      }
      if (packTitle) packTitle.textContent = "Quy cách mỗi Khay *";
      if (priceLabel) priceLabel.textContent = "Giá bán / 1 Khay (₫) *";
      if (stockLabel) stockLabel.textContent = "Số lượng Khay tồn kho *";
      if (stockInput) stockInput.step = "1";
    } else {
      packWrap.classList.remove("hidden");
      if (packInput) {
        packInput.required = true;
        packInput.placeholder = "VD: Gói 250g, Nguyên con 1.2kg...";
      }
      if (packTitle) packTitle.textContent = "Khối lượng / Quy cách cố định *";
      if (priceLabel) priceLabel.textContent = "Giá bán / 1 Đơn vị cố định (₫) *";
      if (stockLabel) stockLabel.textContent = "Số lượng Gói/Con tồn kho *";
      if (stockInput) stockInput.step = "1";
    }
  }

  async function handleCreateNewProduct(e) {
    e.preventDefault();
    const sellMode = document.getElementById("new-prod-sell-mode")?.value || "weight";
    const packLabel = document.getElementById("new-prod-pack-label")?.value.trim() || "";
    const imageInputUrl = document.getElementById("new-prod-image-url")?.value.trim() || "";
    const finalImage = state.newProdImageData || imageInputUrl;

    const newProd = {
      id: "ef-" + Date.now(),
      name: {
        vi: document.getElementById("new-prod-name-vi").value.trim(),
        en: document.getElementById("new-prod-name-en").value.trim()
      },
      category: document.getElementById("new-prod-cat").value,
      origin: document.getElementById("new-prod-origin").value.trim(),
      sellMode,
      packLabel: sellMode === "weight" ? "" : packLabel,
      price: Number(document.getElementById("new-prod-price").value),
      oldPrice: null,
      stock: Number(document.getElementById("new-prod-stock").value),
      image: finalImage,
      desc: {
        vi: document.getElementById("new-prod-desc").value.trim(),
        en: document.getElementById("new-prod-desc").value.trim()
      }
    };

    products.unshift(newProd);
    await persistAllStoreData();

    renderCategories();
    renderProducts();
    renderManagerAll();

    e.target.reset();
    state.newProdImageData = "";
    document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
    handleSellModeChange("weight");
    e.target.closest(".modal-backdrop")?.classList.add("hidden");
    showToast(`✓ Đã đăng bán "${newProd.name.vi}" và tự động lưu!`);
  }

  async function handleDeleteProduct(productId) {
    const idx = products.findIndex(p => p.id === productId);
    if (idx === -1) return;

    const target = products[idx];
    if (!confirm(`Bạn có chắc muốn xóa sản phẩm "${target.name.vi}" khỏi cửa hàng không?`)) {
      return;
    }

    products.splice(idx, 1);
    await persistAllStoreData();

    cart = cart.filter(item => item.productId !== productId);
    saveCart();

    renderCategories();
    renderProducts();
    renderCart();
    renderManagerAll();
    showToast(`🗑️ Đã xóa "${target.name.vi}" và cập nhật hệ thống.`);
  }

  function renderManagerAll() {
    renderManagerKPIs();
    renderManagerInventory();
    renderManagerOrders();
  }

  function renderManagerKPIs() {
    const kpiBox = document.getElementById("mgr-kpi-cards");
    const lowCount = products.filter(p => p.stock <= 3).length;
    const newOrdersCount = orders.filter(o => o.status === "new").length;
    const revenue = orders
      .filter(o => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    const lowBadge = document.getElementById("mgr-lowstock-badge");
    if (lowBadge) {
      lowBadge.textContent = lowCount;
      lowBadge.classList.toggle("hidden", lowCount === 0);
    }
    const orderBadge = document.getElementById("mgr-neworders-badge");
    if (orderBadge) orderBadge.textContent = newOrdersCount;

    if (!kpiBox) return;
    kpiBox.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Tổng mặt hàng đang bán</div>
        <div class="kpi-value">${products.length} SP</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Cảnh báo sắp hết hàng (≤ 3)</div>
        <div class="kpi-value wine">${lowCount} SP</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Đơn hàng mới chờ xử lý</div>
        <div class="kpi-value sea">${newOrdersCount} đơn</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Doanh thu ghi nhận</div>
        <div class="kpi-value">${formatVND(revenue)}</div>
      </div>
    `;
  }

  function renderManagerInventory() {
    const tbody = document.getElementById("mgr-inventory-tbody");
    if (!tbody) return;

    const kw = (document.getElementById("mgr-inv-search")?.value || "").trim().toLowerCase();
    const list = products.filter(p =>
      (p.name.vi || "").toLowerCase().includes(kw) ||
      (p.name.en || "").toLowerCase().includes(kw) ||
      (p.origin || "").toLowerCase().includes(kw)
    );

    tbody.innerHTML = list.map(prod => {
      const unitText = getProductUnitText(prod, "vi");
      const stockUnit = getStockUnitLabel(prod);
      const isLow = prod.stock <= 3;

      return `
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:10px;">
              ${prod.image ? `<img src="${prod.image}" alt="" class="mgr-thumb-img" />` : ""}
              <div>
                <div style="font-weight:700;color:var(--text-charcoal);">${prod.name.vi}</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${prod.name.en}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:700;font-size:11.5px;color:var(--accent-wine);text-transform:uppercase;">${getCategoryLabel(prod.category)}</div>
            <div style="font-size:12px;color:var(--text-muted);">${prod.origin}</div>
          </td>
          <td style="font-weight:700;">
            ${formatVND(prod.price)} <span style="font-size:11.5px;font-weight:500;color:var(--text-muted);">${unitText}</span>
          </td>
          <td>
            <span class="stock-pill ${prod.stock <= 0 ? "out" : (isLow ? "low" : "")}">
              ${prod.stock} ${stockUnit}
            </span>
          </td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-dispatch" data-action="open-restock-modal" data-id="${prod.id}">+ Nhập kho</button>
              <button type="button" class="btn-dispatch danger" data-action="delete-product" data-id="${prod.id}">🗑️ Xóa</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function renderManagerOrders() {
    const pillsBox = document.getElementById("mgr-order-status-pills");
    const listBox = document.getElementById("mgr-orders-list");
    if (!listBox) return;

    const statuses = [
      { id: "all", label: "Tất cả" },
      { id: "new", label: "Đơn mới" },
      { id: "preparing", label: "Đang sơ chế" },
      { id: "delivering", label: "Đang giao" },
      { id: "completed", label: "Hoàn thành" },
      { id: "cancelled", label: "Đã hủy" }
    ];

    if (pillsBox) {
      pillsBox.innerHTML = statuses.map(st => `
        <button type="button" class="status-pill-btn ${state.mgrOrderFilter === st.id ? "active" : ""}" data-action="filter-mgr-orders" data-status="${st.id}">
          ${st.label}
        </button>
      `).join("");
    }

    const filtered = state.mgrOrderFilter === "all"
      ? orders
      : orders.filter(o => o.status === state.mgrOrderFilter);

    if (filtered.length === 0) {
      listBox.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">Chưa có đơn hàng nào ở trạng thái này.</p>`;
      return;
    }

    listBox.innerHTML = filtered.map(ord => `
      <div class="order-card-mgr">
        <div class="order-card-header">
          <div>
            <strong style="font-family:monospace;font-size:15px;">#${ord.id}</strong>
            <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${ord.createdAt}</span>
            <div style="font-size:13px;margin-top:4px;">
              <strong>${ord.customerName}</strong> • ${ord.customerPhone} • ${ord.address}
            </div>
          </div>
          <span class="order-status-badge ${ord.status}">${ord.status.toUpperCase()}</span>
        </div>

        <div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
          ${ord.items.map(i => `<div>• ${i.name} (${i.specLabel} — ${i.cutNote}) × ${i.qty} = <strong>${formatVND(i.unitPrice * i.qty)}</strong></div>`).join("")}
        </div>

        <div class="order-dispatch-bar">
          <div style="font-weight:800;color:var(--accent-wine);">Tổng: ${formatVND(ord.total)} (${ord.payment})</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-dispatch" data-action="print-butcher-slip" data-id="${ord.id}">🖨️ Phiếu pha lóc</button>
            <button type="button" class="btn-dispatch" data-action="cycle-order-status" data-id="${ord.id}">↻ Chuyển trạng thái</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  // =========================================================================
  // 8. BỘ LẮNG NGHE SỰ KIỆN TẬP TRUNG (CLICK, INPUT, CHANGE, SUBMIT)
  // =========================================================================
  document.addEventListener("click", async function (e) {
    const target = e.target.closest("[data-action]");
    if (!target) {
      if (e.target.classList.contains("modal-backdrop") || e.target.classList.contains("drawer-backdrop")) {
        e.target.classList.add("hidden");
      }
      return;
    }

    const action = target.dataset.action;

    if (action === "set-lang") {
      applyLanguage(target.dataset.lang);
    } else if (action === "toggle-mobile-nav") {
      document.getElementById("mobile-nav-drawer")?.classList.toggle("hidden");
    } else if (action === "toggle-mobile-sidebar") {
      document.getElementById("shop-sidebar")?.classList.toggle("mobile-collapsed");
    } else if (action === "select-category") {
      state.category = target.dataset.category || "all";
      renderCategories();
      renderProducts();
      if (target.dataset.scroll === "shop") {
        document.getElementById("shop-section")?.scrollIntoView({ behavior: "smooth" });
      }
    } else if (action === "apply-price") {
      const slider = document.getElementById("price-slider-input");
      if (slider) state.maxPrice = Number(slider.value);
      renderProducts();
    } else if (action === "reset-filters") {
      state.category = "all";
      state.search = "";
      state.maxPrice = 5000000;
      state.sort = "default";
      const searchInput = document.getElementById("header-search-input");
      if (searchInput) searchInput.value = "";
      const slider = document.getElementById("price-slider-input");
      if (slider) slider.value = "5000000";
      const priceVal = document.getElementById("price-slider-value");
      if (priceVal) priceVal.textContent = formatVND(5000000);
      renderCategories();
      renderProducts();
    } else if (action === "open-product-modal") {
      openProductModal(target.dataset.id);
    } else if (action === "close-product-modal") {
      target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "select-modal-weight") {
      state.modalWeight = Math.max(0.1, Number(target.dataset.weight) || 0.5);
      const slider = document.getElementById("modal-weight-slider");
      const numInput = document.getElementById("modal-weight-input");
      if (slider) slider.value = String(Math.min(5, state.modalWeight));
      if (numInput) numInput.value = String(state.modalWeight);
      updateModalLiveSubtotal();
    } else if (action === "modal-qty-delta") {
      state.modalQty = Math.max(1, state.modalQty + Number(target.dataset.delta));
      const qtyEl = document.getElementById("modal-qty-display");
      if (qtyEl) qtyEl.textContent = String(state.modalQty);
      updateModalLiveSubtotal();
    } else if (action === "confirm-modal-add") {
      const cut = document.getElementById("modal-cut-select")?.value || "";
      const note = document.getElementById("modal-butcher-note")?.value || "";
      addToCart(state.modalProductId, state.modalWeight, state.modalQty, cut, note);
      target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "quick-add") {
      addToCart(target.dataset.id, 0.5, 1);
    } else if (action === "remove-cart-item") {
      cart = cart.filter(i => i.key !== target.dataset.key);
      saveCart();
      renderCart();
    } else if (action === "open-cart") {
      document.querySelector(".drawer-backdrop")?.classList.remove("hidden");
    } else if (action === "close-cart") {
      document.querySelector(".drawer-backdrop")?.classList.add("hidden");
    } else if (action === "set-delivery-mode") {
      state.deliveryMode = target.dataset.mode;
      document.getElementById("deliv-btn-express")?.classList.toggle("active", state.deliveryMode === "express");
      document.getElementById("deliv-btn-pickup")?.classList.toggle("active", state.deliveryMode === "pickup");
      document.getElementById("single-store-pickup-info")?.classList.toggle("hidden", state.deliveryMode !== "pickup");
      const addrWrap = document.getElementById("chk-address-wrap");
      const addrInput = document.getElementById("chk-address");
      if (addrWrap) addrWrap.classList.toggle("hidden", state.deliveryMode === "pickup");
      if (addrInput) addrInput.required = state.deliveryMode !== "pickup";
    } else if (action === "dismiss-order-success") {
      document.getElementById("order-success-banner")?.classList.add("hidden");
      document.querySelector(".drawer-backdrop")?.classList.add("hidden");
    } else if (action === "open-manager-route") {
      if (state.isManagerLoggedIn) {
        switchToManagerPortal(true);
      } else {
        document.getElementById("manager-auth-form")?.closest(".modal-backdrop")?.classList.remove("hidden");
      }
    } else if (action === "cancel-manager-auth") {
      target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "go-storefront") {
      switchToManagerPortal(false);
    } else if (action === "manager-logout") {
      state.isManagerLoggedIn = false;
      sessionStorage.removeItem("ef_mgr_auth");
      switchToManagerPortal(false);
    } else if (action === "switch-mgr-tab") {
      state.mgrTab = target.dataset.tab;
      document.querySelectorAll(".mgr-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === state.mgrTab);
      });
      ["inventory", "orders", "settings"].forEach(t => {
        document.getElementById(`mgr-tab-${t}`)?.classList.toggle("hidden", t !== state.mgrTab);
      });
    } else if (action === "open-add-product-modal") {
      state.newProdImageData = "";
      document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
      handleSellModeChange("weight");
      document.getElementById("add-product-form")?.closest(".modal-backdrop")?.classList.remove("hidden");
    } else if (action === "clear-new-prod-image") {
      state.newProdImageData = "";
      const urlInput = document.getElementById("new-prod-image-url");
      const fileInput = document.getElementById("new-prod-image-file");
      if (urlInput) urlInput.value = "";
      if (fileInput) fileInput.value = "";
      document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
    } else if (action === "delete-product") {
      await handleDeleteProduct(target.dataset.id);
    } else if (action === "open-restock-modal") {
      const prod = products.find(p => p.id === target.dataset.id);
      if (!prod) return;
      state.restockProductId = prod.id;
      const nameLabel = document.getElementById("restock-product-name");
      if (nameLabel) {
        nameLabel.textContent = `${prod.name.vi} (Hiện còn: ${prod.stock} ${getStockUnitLabel(prod)})`;
      }
      document.getElementById("restock-form")?.closest(".modal-backdrop")?.classList.remove("hidden");
    } else if (action === "filter-mgr-orders") {
      state.mgrOrderFilter = target.dataset.status;
      renderManagerOrders();
    } else if (action === "cycle-order-status") {
      const ord = orders.find(o => o.id === target.dataset.id);
      if (!ord) return;
      const flow = ["new", "preparing", "delivering", "completed"];
      const nextIdx = (flow.indexOf(ord.status) + 1) % flow.length;
      ord.status = flow[nextIdx];
      await persistAllStoreData();
      renderManagerAll();
    } else if (action === "print-butcher-slip") {
      const ord = orders.find(o => o.id === target.dataset.id);
      const slipArea = document.getElementById("printable-slip-area");
      if (!ord || !slipArea) return;
      slipArea.textContent =
        `=== PHIẾU SƠ CHẾ EMILY FOOD ===\nMã đơn: #${ord.id} | ${ord.createdAt}\nKhách: ${ord.customerName} (${ord.customerPhone})\nGiao nhận: ${ord.address}\n-------------------------------\n` +
        ord.items.map(i => `- ${i.name}\n  Quy cách: ${i.specLabel} x ${i.qty} | Sơ chế: ${i.cutNote}`).join("\n") +
        `\n-------------------------------\nGhi chú: ${ord.note || "Không có"}`;
      slipArea.closest(".modal-backdrop")?.classList.remove("hidden");
    } else if (action === "trigger-window-print") {
      window.print();
    } else if (action === "copy-slip-text") {
      const text = document.getElementById("printable-slip-area")?.textContent || "";
      navigator.clipboard?.writeText(text);
      showToast("📋 Đã sao chép nội dung phiếu pha lóc!");
    }
  });

  document.addEventListener("input", function (e) {
    const action = e.target.dataset.action;
    if (action === "search-input") {
      state.search = e.target.value.trim();
      renderProducts();
    } else if (action === "price-slide") {
      const label = document.getElementById("price-slider-value");
      if (label) label.textContent = formatVND(e.target.value);
    } else if (action === "mgr-inv-search") {
      renderManagerInventory();
    } else if (action === "modal-weight-slide") {
      state.modalWeight = Math.max(0.1, Number(e.target.value) || 0.5);
      const numInput = document.getElementById("modal-weight-input");
      if (numInput) numInput.value = String(state.modalWeight);
      updateModalLiveSubtotal();
    } else if (action === "modal-weight-input") {
      const parsed = parseFloat(e.target.value);
      if (!isNaN(parsed) && parsed > 0) {
        state.modalWeight = parsed;
        const slider = document.getElementById("modal-weight-slider");
        if (slider) slider.value = String(Math.min(5, Math.max(0.1, parsed)));
        updateModalLiveSubtotal();
      }
    } else if (action === "preview-new-prod-url") {
      state.newProdImageData = "";
      const val = e.target.value.trim();
      const prevWrap = document.getElementById("new-prod-image-preview-wrap");
      const prevImg = document.getElementById("new-prod-image-preview");
      if (val && prevImg && prevWrap) {
        prevImg.src = val;
        prevWrap.classList.remove("hidden");
      } else {
        prevWrap?.classList.add("hidden");
      }
    }
  });

  document.addEventListener("change", function (e) {
    const action = e.target.dataset.action;
    if (action === "sort-change") {
      state.sort = e.target.value;
      renderProducts();
    } else if (action === "change-sell-mode") {
      handleSellModeChange(e.target.value);
    } else if (action === "change-storage-mode") {
      toggleStorageConfigFields(e.target.value);
    } else if (action === "upload-new-prod-image") {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 600;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          state.newProdImageData = canvas.toDataURL("image/webp", 0.85);

          const urlInput = document.getElementById("new-prod-image-url");
          if (urlInput) urlInput.value = file.name;
          const prevWrap = document.getElementById("new-prod-image-preview-wrap");
          const prevImg = document.getElementById("new-prod-image-preview");
          if (prevImg) prevImg.src = state.newProdImageData;
          prevWrap?.classList.remove("hidden");
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  document.addEventListener("submit", async function (e) {
    const action = e.target.dataset.action;
    if (action === "submit-order") {
      await handleOrderSubmit(e);
    } else if (action === "submit-manager-auth") {
      e.preventDefault();
      const pw = document.getElementById("mgr-login-password")?.value || "";
      if (pw === settings.mgrPassword) {
        state.isManagerLoggedIn = true;
        sessionStorage.setItem("ef_mgr_auth", "1");
        document.getElementById("mgr-auth-error")?.classList.add("hidden");
        e.target.closest(".modal-backdrop")?.classList.add("hidden");
        switchToManagerPortal(true);
      } else {
        document.getElementById("mgr-auth-error")?.classList.remove("hidden");
      }
    } else if (action === "submit-new-product") {
      await handleCreateNewProduct(e);
    } else if (action === "submit-restock") {
      e.preventDefault();
      const prod = products.find(p => p.id === state.restockProductId);
      if (prod) {
        const addedQty = Number(document.getElementById("restock-kg-input")?.value || 0);
        prod.stock = Number((prod.stock + addedQty).toFixed(2));
        await persistAllStoreData();
        renderProducts();
        renderManagerAll();
        showToast(`✓ Đã nhập thêm kho cho "${prod.name.vi}"!`);
      }
      e.target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "save-store-settings") {
      e.preventDefault();
      settings.storeName = document.getElementById("cfg-store-name")?.value.trim() || settings.storeName;
      settings.storeAddress = document.getElementById("cfg-store-address")?.value.trim() || settings.storeAddress;
      settings.storeHotline = document.getElementById("cfg-store-hotline")?.value.trim() || settings.storeHotline;
      settings.storeHours = document.getElementById("cfg-store-hours")?.value.trim() || settings.storeHours;
      if (document.getElementById("cfg-mgr-zalo")) {
        settings.mgrZalo = document.getElementById("cfg-mgr-zalo").value.trim();
      }
      if (document.getElementById("cfg-mgr-email")) {
        settings.mgrEmail = document.getElementById("cfg-mgr-email").value.trim();
      }
      settings.mgrPassword = document.getElementById("cfg-mgr-password")?.value.trim() || settings.mgrPassword;
      settings.storageMode = document.getElementById("cfg-storage-mode")?.value || "local";
      settings.firebaseConfigJson = document.getElementById("cfg-firebase-json")?.value.trim() || "";
      settings.serverApiUrl = document.getElementById("cfg-server-api-url")?.value.trim() || "";

      await persistAllStoreData();
      syncStoreSettingsToDOM();
      initCloudStorageIfConfigured();
      showToast("✓ Đã lưu cấu hình hệ thống & đồng bộ dữ liệu!");
    }
  });

  // =========================================================================
  // 9. KHỞI TẠO ỨNG DỤNG KHI TẢI TRANG
  // =========================================================================
  function init() {
    syncStoreSettingsToDOM();
    initCloudStorageIfConfigured();
    applyLanguage(state.lang);

    if (window.location.hash === "#/quan-ly" && state.isManagerLoggedIn) {
      switchToManagerPortal(true);
    } else {
      switchToManagerPortal(false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
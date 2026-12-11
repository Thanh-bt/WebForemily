(function () {
  "use strict";

  // =========================================================================
  // 1. DANH SÁCH SẢN PHẨM: xem file products.js
  // =========================================================================
  const DEFAULT_PRODUCTS = window.EF_PRODUCTS || [];

  const CATEGORIES = [
    { id: "all", vi: "Tất cả sản phẩm", en: "All Products" },
    { id: "seafood", vi: "Seafood (Hải sản)", en: "Seafood" },
    { id: "beef", vi: "Thịt Bò (Beef)", en: "Beef" },
    { id: "vegetarian", vi: "Thực phẩm chay", en: "Vegetarian" },
    { id: "ready-to-cook", vi: "Ready to cook", en: "Ready to cook" },
    { id: "other", vi: "Các loại khác (Iberico - Lamb)", en: "Iberico Pork - Lamb" }
  ];

  const STORE_INFO = {
    name: "Emily Food",
    address: "Số 18 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP.HCM",
    hotline: "028 3744 2565",
    hours: "08:00 – 19:00 (Thứ 2 – Chủ Nhật)"
  };

  const I18N = {
    vi: {
      nav_home: "Trang chủ",
      nav_products: "Sản phẩm",
      nav_quality: "Chất lượng",
      cart_btn: "Giỏ hàng",
      search_placeholder: "Tìm Wagyu, Bào ngư, Sò điệp, Iberico...",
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
      modal_weight_label: "1. Chọn quy cách / khối lượng:",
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
      nav_quality: "Quality",
      cart_btn: "Cart",
      search_placeholder: "Search Wagyu, Scallop, Iberico...",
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
      modal_weight_label: "1. Select option / weight:",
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
  // 2. TRẠNG THÁI ỨNG DỤNG
  // =========================================================================
  const products = DEFAULT_PRODUCTS;
  let orders = []; // tải từ máy chủ (hoặc localStorage ở chế độ demo) khi mở trang quản lý
  let cart = loadJSON("emily_food_cart", []);

  const state = {
    lang: "vi",
    category: "all",
    search: "",
    maxPrice: 3500000,
    sort: "default",
    page: 1,
    perPage: 12,
    deliveryMode: "express",
    isManagerLoggedIn: false, // xác định khi khởi tạo (xem mục 7)
    mgrTab: "orders",
    mgrOrderFilter: "all",
    modalProductId: null,
    modalWeight: 0.5,
    modalQty: 1
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveCart() {
    localStorage.setItem("emily_food_cart", JSON.stringify(cart));
  }

  function formatVND(num) {
    return Number(num || 0).toLocaleString("vi-VN") + " ₫";
  }

  // Hiển thị ngày giờ (đơn từ máy chủ dùng chuẩn ISO, đơn demo cũ là chuỗi sẵn)
  function formatDate(value) {
    const d = new Date(value);
    return isNaN(d.getTime()) ? String(value ?? "") : d.toLocaleString("vi-VN");
  }

  // =========================================================================
  // LỚP API — mọi thao tác đơn hàng & đăng nhập quản lý đều đi qua đây
  //  - Chạy qua máy chủ Node.js (server/server.js): gọi /api/...
  //    → mật khẩu & đơn hàng nằm trên máy chủ, KHÔNG nằm trong file này.
  //  - Mở trực tiếp file index.html (không có máy chủ): CHẾ ĐỘ DEMO,
  //    đơn hàng chỉ lưu trong localStorage của trình duyệt đang dùng.
  // =========================================================================
  const DEMO_PASSWORD = "admin123"; // CHỈ dùng ở chế độ demo, máy chủ thật không dùng giá trị này
  const DEMO_ORDERS_KEY = "emily_food_orders";
  let backendAvailable = false;

  async function apiRequest(method, url, body) {
    const res = await fetch(url, {
      method,
      credentials: "same-origin",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined
    });
    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      /* phản hồi không phải JSON */
    }
    if (!res.ok) {
      const err = new Error(data.error || `Lỗi máy chủ (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  // Đơn hàng ở chế độ demo (giống cách máy chủ tính giá)
  function buildDemoOrder(payload) {
    const items = payload.items.map((raw) => {
      const prod = products.find((p) => p.id === raw.productId);
      if (!prod) return null;
      const factor = prod.sellMode === "weight" ? (Number(raw.weight) === 1 ? 1 : 0.5) : 1;
      return {
        productId: prod.id,
        name: prod.name.vi,
        specLabel: prod.sellMode === "weight" ? (factor === 0.5 ? "Gói 500g" : "Gói 1 KG") : prod.packLabel,
        weight: factor,
        cutNote: raw.cutNote || "Giữ nguyên tiêu chuẩn",
        butcherNote: raw.butcherNote || "",
        unitPrice: Math.round(prod.price * factor),
        qty: raw.qty
      };
    }).filter(Boolean);

    const existing = loadJSON(DEMO_ORDERS_KEY, []);
    let id;
    do {
      id = "EF-DEMO-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    } while (existing.some((o) => o.id === id));

    return {
      id,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      deliveryMode: payload.deliveryMode,
      address: payload.deliveryMode === "pickup" ? `Nhận tại cửa hàng (${STORE_INFO.address})` : payload.address,
      note: payload.note,
      payment: payload.payment,
      status: "new",
      items,
      total: items.reduce((s, i) => s + i.unitPrice * i.qty, 0)
    };
  }

  const API = {
    // Trả về { loggedIn } nếu có máy chủ, null nếu không (→ chế độ demo)
    async detectBackend() {
      try {
        const data = await apiRequest("GET", "/api/session");
        backendAvailable = data.backend === "emily-food";
        return backendAvailable ? data : null;
      } catch (e) {
        backendAvailable = false;
        return null;
      }
    },

    async login(password) {
      if (backendAvailable) {
        await apiRequest("POST", "/api/login", { password });
        return;
      }
      if (password !== DEMO_PASSWORD) throw new Error("Mật khẩu không chính xác!");
      sessionStorage.setItem("ef_mgr_auth", "1");
    },

    async logout() {
      if (backendAvailable) {
        await apiRequest("POST", "/api/logout", {});
        return;
      }
      sessionStorage.removeItem("ef_mgr_auth");
    },

    async createOrder(payload) {
      if (backendAvailable) {
        return (await apiRequest("POST", "/api/orders", payload)).order;
      }
      const order = buildDemoOrder(payload);
      const list = loadJSON(DEMO_ORDERS_KEY, []);
      list.unshift(order);
      localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(list));
      return order;
    },

    async listOrders() {
      if (backendAvailable) {
        return (await apiRequest("GET", "/api/orders")).orders || [];
      }
      return loadJSON(DEMO_ORDERS_KEY, []);
    },

    // action: "advance" (chuyển trạng thái tiếp theo) | "cancel" (hủy đơn)
    async updateOrder(id, action) {
      if (backendAvailable) {
        return (await apiRequest("PATCH", `/api/orders/${encodeURIComponent(id)}`, { action })).order;
      }
      const list = loadJSON(DEMO_ORDERS_KEY, []);
      const ord = list.find((o) => o.id === id);
      if (!ord) throw new Error("Không tìm thấy đơn hàng");
      const flow = ["new", "preparing", "delivering", "completed"];
      const curIdx = flow.indexOf(ord.status);
      const isClosed = ord.status === "cancelled" || ord.status === "completed";
      if (isClosed || curIdx === -1) throw new Error("Đơn này đã đóng, không thể thay đổi.");
      ord.status = action === "cancel" ? "cancelled" : flow[curIdx + 1];
      localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(list));
      return ord;
    }
  };

  // Escape dữ liệu người dùng nhập trước khi chèn vào innerHTML (chống XSS)
  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Ảnh sản phẩm (nếu có) hoặc biểu tượng danh mục
  function getProductVisualHTML(prod, iconSize) {
    if (prod.image) {
      return `<img class="product-img" src="${encodeURI(prod.image)}" alt="${escapeHTML(prod.name.vi)}" loading="lazy" />`;
    }
    return `<div style="font-size:${iconSize}px;">${getCategoryIcon(prod.category)}</div>`;
  }

  function showToast(msg) {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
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
    }, 3000);
  }

  function getProductUnitText(prod, lang = state.lang) {
    if (prod.sellMode === "fixed") {
      return prod.packLabel ? `/ ${prod.packLabel}` : (lang === "vi" ? "/ gói" : "/ pack");
    }
    return "/ kg";
  }

  function getCategoryLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found[state.lang] : catId;
  }

  function getCategoryIcon(catId) {
    if (catId === "seafood") return "🦐";
    if (catId === "beef") return "🥩";
    if (catId === "vegetarian") return "🥗";
    if (catId === "ready-to-cook") return "🍱";
    return "🍖";
  }

  // =========================================================================
  // 3. NGÔN NGỮ & HIỂN THỊ CỬA HÀNG
  // =========================================================================
  function applyLanguage(lang) {
    state.lang = lang;
    document.getElementById("lang-btn-vi")?.classList.toggle("active", lang === "vi");
    document.getElementById("lang-btn-en")?.classList.toggle("active", lang === "en");

    const dict = I18N[lang] || I18N.vi;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });

    renderCategories();
    renderProductsGrid();
    renderCart();
  }

  function renderCategories() {
    const listEl = document.getElementById("sidebar-category-list");
    if (!listEl) return;

    listEl.innerHTML = CATEGORIES.map((cat) => {
      const count = cat.id === "all"
        ? products.length
        : products.filter((p) => p.category === cat.id).length;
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
    let list = products.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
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

  function renderProductsGrid() {
    const grid = document.getElementById("product-grid");
    const emptyBox = document.getElementById("empty-products-box");
    const countLabel = document.getElementById("results-count-label");
    const paginationBar = document.getElementById("pagination-bar");
    if (!grid) return;

    const filtered = getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
    if (state.page > totalPages) state.page = 1;

    const startIdx = (state.page - 1) * state.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

    if (countLabel) {
      countLabel.textContent = state.lang === "vi"
        ? `Hiển thị ${pageItems.length} / ${filtered.length} sản phẩm`
        : `Showing ${pageItems.length} of ${filtered.length} products`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyBox?.classList.remove("hidden");
      paginationBar?.classList.add("hidden");
      return;
    }

    emptyBox?.classList.add("hidden");

    grid.innerHTML = pageItems.map((prod) => {
      const isSea = prod.category === "seafood";
      const unitText = getProductUnitText(prod, state.lang);
      const specBadge = prod.sellMode === "fixed"
        ? `📦 ${prod.packLabel}`
        : "⚖️ Bán theo kg (500g / 1kg)";

      return `
        <article class="product-card">
          <div class="product-visual-box ${isSea ? "sea-theme" : ""}" data-action="open-product-modal" data-id="${prod.id}">
            <div class="product-badges-top">
              <span class="badge-origin">${prod.origin}</span>
            </div>
            <div style="text-align:center;">
              <div style="margin-bottom:6px;">${getProductVisualHTML(prod, 40)}</div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${specBadge}</div>
            </div>
          </div>

          <div class="product-body">
            <div>
              <div class="product-cat-label ${isSea ? "sea" : ""}">${getCategoryLabel(prod.category)}</div>
              <h3 class="product-title" data-action="open-product-modal" data-id="${prod.id}">
                ${prod.name[state.lang] || prod.name.vi}
              </h3>
              <div class="product-en-sub">${prod.name.en}</div>
            </div>

            <div>
              <div class="product-price-row">
                <span class="price-current ${isSea ? "sea" : ""}">${formatVND(prod.price)}</span>
                <span class="price-unit">${unitText}</span>
              </div>

              <div class="product-card-actions">
                <button type="button" class="btn-card-add ${isSea ? "sea" : ""}" data-action="quick-add" data-id="${prod.id}">
                  ${state.lang === "vi" ? "+ Thêm nhanh" : "+ Quick Add"}
                </button>
                <button type="button" class="btn-card-custom" data-action="open-product-modal" data-id="${prod.id}">
                  ${state.lang === "vi" ? "Tùy chọn" : "Options"}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Phân trang
    if (paginationBar) {
      if (totalPages <= 1) {
        paginationBar.classList.add("hidden");
      } else {
        paginationBar.classList.remove("hidden");
        let btns = `<button type="button" class="page-btn" data-action="goto-page" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>← Trước</button>`;
        for (let i = 1; i <= totalPages; i++) {
          btns += `<button type="button" class="page-btn ${i === state.page ? "active" : ""}" data-action="goto-page" data-page="${i}">${i}</button>`;
        }
        btns += `<button type="button" class="page-btn" data-action="goto-page" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>Sau →</button>`;
        paginationBar.innerHTML = btns;
      }
    }
  }

  function openProductModal(productId) {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    state.modalProductId = prod.id;
    state.modalQty = 1;

    const backdrop = document.getElementById("product-detail-backdrop");
    if (!backdrop) return;

    document.getElementById("modal-origin-tag").textContent = `${prod.origin} • ${getCategoryLabel(prod.category)}`;
    document.getElementById("modal-product-artwork").innerHTML = getProductVisualHTML(prod, 48);
    document.getElementById("modal-product-title").textContent = `${prod.name.vi} (${prod.name.en})`;
    document.getElementById("modal-unit-price").textContent = `${formatVND(prod.price)} ${getProductUnitText(prod)}`;
    document.getElementById("modal-product-desc").textContent = prod.desc[state.lang] || prod.desc.vi || "";
    document.getElementById("modal-qty-display").textContent = "1";
    const noteEl = document.getElementById("modal-butcher-note");
    if (noteEl) noteEl.value = "";

    const weightGrid = backdrop.querySelector(".weight-options-grid");
    const weightLabel = backdrop.querySelector('[data-i18n="modal_weight_label"]');

    if (prod.sellMode === "fixed") {
      state.modalWeight = 1;
      if (weightLabel) weightLabel.textContent = state.lang === "vi" ? "1. Quy cách đóng gói cố định:" : "1. Fixed pack size:";
      if (weightGrid) {
        weightGrid.innerHTML = `
          <div class="weight-option-btn active" style="grid-column: 1 / -1; cursor: default;">
            <div style="font-weight:700;font-size:13.5px;">${prod.packLabel}</div>
            <div style="font-size:12px;color:var(--accent-wine);font-weight:600;">${formatVND(prod.price)} / đơn vị</div>
          </div>
        `;
      }
    } else {
      state.modalWeight = 0.5;
      if (weightLabel) weightLabel.textContent = state.lang === "vi" ? "1. Chọn quy cách trọng lượng:" : "1. Select weight:";
      if (weightGrid) {
        weightGrid.innerHTML = `
          <button type="button" id="weight-opt-500" class="weight-option-btn active" data-action="select-modal-weight" data-weight="0.5">
            <div style="font-weight:700;font-size:13.5px;">Gói 500g (0.5 KG)</div>
            <div style="font-size:12px;color:var(--accent-wine);font-weight:600;">${formatVND(prod.price * 0.5)}</div>
          </button>
          <button type="button" id="weight-opt-1000" class="weight-option-btn" data-action="select-modal-weight" data-weight="1">
            <div style="font-weight:700;font-size:13.5px;">Gói 1 KG (1.0 KG)</div>
            <div style="font-size:12px;color:var(--accent-wine);font-weight:600;">${formatVND(prod.price)}</div>
          </button>
        `;
      }
    }

    const cutSelect = document.getElementById("modal-cut-select");
    if (cutSelect) {
      const cuts = prod.sellMode === "fixed"
        ? ["Không (Giữ nguyên đóng gói tiêu chuẩn)", "Hút chân không bổ sung"]
        : ["Không (Giữ nguyên tiêu chuẩn)", "Cắt Steak dày 2.5cm", "Thái lát mỏng lẩu / nướng", "Để nguyên khối"];
      cutSelect.innerHTML = cuts.map((c) => `<option value="${c}">${c}</option>`).join("");
    }

    backdrop.classList.remove("hidden");
  }

  // =========================================================================
  // 4. GIỎ HÀNG & ĐẶT HÀNG
  // =========================================================================
  function addToCart(productId, weightFactor = 0.5, qty = 1, cutNote = "Giữ nguyên tiêu chuẩn", butcherNote = "") {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    const actualFactor = prod.sellMode === "weight" ? weightFactor : 1;
    const unitPrice = Math.round(prod.price * actualFactor);
    const specLabel = prod.sellMode === "weight"
      ? (actualFactor === 0.5 ? "Gói 500g" : "Gói 1 KG")
      : prod.packLabel;

    const existing = cart.find(
      (item) => item.productId === productId &&
        item.specLabel === specLabel &&
        item.cutNote === cutNote &&
        (item.butcherNote || "") === butcherNote
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: "c-" + Date.now() + Math.random().toString(36).slice(2, 6),
        productId: prod.id,
        name: prod.name.vi,
        specLabel,
        weight: actualFactor,
        cutNote,
        butcherNote,
        unitPrice,
        qty
      });
    }

    saveCart();
    renderCart();
    showToast(`✓ Đã thêm "${prod.name.vi}" (${specLabel}) vào giỏ hàng!`);
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    const headerBadge = document.getElementById("header-cart-count");
    const sideBadge = document.getElementById("sidebar-cart-count");
    if (headerBadge) headerBadge.textContent = totalItems;
    if (sideBadge) sideBadge.textContent = totalItems;

    const sideList = document.getElementById("sidebar-cart-list");
    const sideFooter = document.getElementById("sidebar-cart-footer");
    const sideTotal = document.getElementById("sidebar-cart-total");

    if (sideList) {
      if (cart.length === 0) {
        sideList.innerHTML = `<p style="font-size:12.5px;color:var(--text-light);text-align:center;padding:12px 0;">Giỏ hàng đang trống.</p>`;
        sideFooter?.classList.add("hidden");
      } else {
        sideList.innerHTML = cart.map((item) => `
          <div class="mini-cart-item">
            <div>
              <div style="font-weight:700;">${escapeHTML(item.name)}</div>
              <div style="font-size:11.5px;color:var(--text-muted);">${escapeHTML(item.specLabel)} × ${item.qty} = <strong>${formatVND(item.unitPrice * item.qty)}</strong></div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-key="${escapeHTML(item.key)}">✕</button>
          </div>
        `).join("");
        if (sideTotal) sideTotal.textContent = formatVND(totalAmount);
        sideFooter?.classList.remove("hidden");
      }
    }

    const drawerItems = document.getElementById("drawer-cart-items");
    const checkoutForm = document.getElementById("checkout-form");
    const grandTotal = document.getElementById("drawer-grand-total");

    if (drawerItems) {
      if (cart.length === 0) {
        drawerItems.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">Chưa có sản phẩm nào trong giỏ hàng.</p>`;
        checkoutForm?.classList.add("hidden");
      } else {
        drawerItems.innerHTML = cart.map((item) => `
          <div class="drawer-cart-item">
            <div style="flex:1;">
              <div style="font-weight:700;font-size:13.5px;">${escapeHTML(item.name)}</div>
              <div style="font-size:12px;color:var(--text-muted);">${escapeHTML(item.specLabel)} • ${escapeHTML(item.cutNote)}</div>
              ${item.butcherNote ? `<div style="font-size:12px;color:var(--text-muted);font-style:italic;">📝 ${escapeHTML(item.butcherNote)}</div>` : ""}
              <div style="font-weight:700;color:var(--accent-wine);font-size:13px;margin-top:4px;">
                ${formatVND(item.unitPrice)} × ${item.qty} = ${formatVND(item.unitPrice * item.qty)}
              </div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-key="${escapeHTML(item.key)}">✕</button>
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

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn?.disabled) return; // chống bấm 2 lần

    // Chỉ gửi lựa chọn của khách; giá & tổng tiền do máy chủ tự tính
    const payload = {
      customerName: document.getElementById("chk-name").value.trim(),
      customerPhone: document.getElementById("chk-phone").value.trim(),
      deliveryMode: state.deliveryMode,
      address: state.deliveryMode === "pickup" ? "" : document.getElementById("chk-address").value.trim(),
      note: document.getElementById("chk-note").value.trim(),
      payment: document.getElementById("chk-payment").value,
      items: cart.map((item) => ({
        productId: item.productId,
        // giỏ hàng cũ chưa có "weight" → suy ra từ quy cách
        weight: item.weight ?? (item.specLabel === "Gói 1 KG" ? 1 : 0.5),
        qty: item.qty,
        cutNote: item.cutNote,
        butcherNote: item.butcherNote || ""
      }))
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi đơn...";
    }

    try {
      const order = await API.createOrder(payload);

      cart = [];
      saveCart();
      renderCart();

      const banner = document.getElementById("order-success-banner");
      if (banner) {
        document.getElementById("order-ok-code").textContent = `Mã đơn hàng: ${order.id}`;
        document.getElementById("order-ok-summary").textContent =
          `Cảm ơn ${order.customerName}! Tổng thanh toán ${formatVND(order.total)} (${order.payment}). Emily Food đang chuẩn bị đơn hàng cho bạn.`;
        banner.classList.remove("hidden");
      }
      form.reset();
    } catch (err) {
      showToast("⚠️ Không gửi được đơn hàng: " + err.message);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = (I18N[state.lang] || I18N.vi).btn_confirm_order;
      }
    }
  }

  // =========================================================================
  // 5. CỔNG QUẢN LÝ ĐƠN HÀNG (KHÔNG KHO, KHÔNG THÊM/XÓA SP, KHÔNG CẤU HÌNH)
  // =========================================================================
  let ordersPollTimer = null;

  // Phiên đăng nhập hết hạn / bị đăng xuất → quay về trang bán hàng & mở ô đăng nhập
  function handleSessionExpired() {
    state.isManagerLoggedIn = false;
    orders = [];
    switchToManagerPortal(false);
    document.getElementById("manager-auth-backdrop")?.classList.remove("hidden");
    showToast("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.");
  }

  async function refreshManagerOrders(silent = false) {
    try {
      const prevNew = orders.filter((o) => o.status === "new").length;
      orders = await API.listOrders();
      renderManagerAll();
      const nowNew = orders.filter((o) => o.status === "new").length;
      if (silent && nowNew > prevNew) showToast(`🔔 Có ${nowNew - prevNew} đơn hàng mới!`);
    } catch (err) {
      if (err.status === 401) return handleSessionExpired();
      if (!silent) showToast("⚠️ Không tải được đơn hàng: " + err.message);
    }
  }

  async function changeOrderStatus(id, action) {
    try {
      const updated = await API.updateOrder(id, action);
      const idx = orders.findIndex((o) => o.id === id);
      if (idx !== -1) orders[idx] = updated;
      renderManagerAll();
    } catch (err) {
      if (err.status === 401) return handleSessionExpired();
      showToast("⚠️ " + err.message);
      refreshManagerOrders(true);
    }
  }

  function switchToManagerPortal(show) {
    const mgrShell = document.getElementById("manager-portal-shell");
    const storeParts = document.querySelectorAll(
      ".top-utility-bar, .main-header, .hero-section, #shop-section, #quality-commitments, .main-footer"
    );

    if (show) {
      storeParts.forEach((el) => el.classList.add("hidden"));
      mgrShell?.classList.remove("hidden");
      window.location.hash = "#/quan-ly";
      renderManagerAll();
      refreshManagerOrders();
      // Tự tải lại đơn mới mỗi 30 giây khi đang mở trang quản lý
      clearInterval(ordersPollTimer);
      ordersPollTimer = setInterval(() => refreshManagerOrders(true), 30000);
    } else {
      clearInterval(ordersPollTimer);
      ordersPollTimer = null;
      mgrShell?.classList.add("hidden");
      storeParts.forEach((el) => el.classList.remove("hidden"));
      if (window.location.hash === "#/quan-ly") {
        history.replaceState(null, "", window.location.pathname);
      }
    }
  }

  function renderManagerAll() {
    document.querySelectorAll(".mgr-product-count").forEach((el) => { el.textContent = products.length; });
    renderManagerKPIs();
    renderManagerOrders();
    renderManagerCatalog();
  }

  function renderManagerKPIs() {
    const kpiBox = document.getElementById("mgr-kpi-cards");
    const newOrdersCount = orders.filter((o) => o.status === "new").length;
    const revenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    const orderBadge = document.getElementById("mgr-neworders-badge");
    if (orderBadge) orderBadge.textContent = newOrdersCount;

    if (!kpiBox) return;
    kpiBox.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Danh mục cố định đang bán</div>
        <div class="kpi-value">${products.length} món</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Đơn hàng mới chờ xử lý</div>
        <div class="kpi-value sea">${newOrdersCount} đơn</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Doanh thu ghi nhận</div>
        <div class="kpi-value wine">${formatVND(revenue)}</div>
      </div>
    `;
  }

  function renderManagerOrders() {
    const pillsBox = document.getElementById("mgr-order-status-pills");
    const listBox = document.getElementById("mgr-orders-list");
    if (!listBox) return;

    const statuses = [
      { id: "all", label: "Tất cả đơn" },
      { id: "new", label: "Đơn mới" },
      { id: "preparing", label: "Đang chuẩn bị" },
      { id: "delivering", label: "Đang giao" },
      { id: "completed", label: "Hoàn thành" },
      { id: "cancelled", label: "Đã hủy" }
    ];

    if (pillsBox) {
      pillsBox.innerHTML = statuses.map((st) => `
        <button type="button" class="status-pill-btn ${state.mgrOrderFilter === st.id ? "active" : ""}" data-action="filter-mgr-orders" data-status="${st.id}">
          ${st.label}
        </button>
      `).join("");
    }

    const filtered = state.mgrOrderFilter === "all"
      ? orders
      : orders.filter((o) => o.status === state.mgrOrderFilter);

    if (filtered.length === 0) {
      listBox.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">Chưa có đơn hàng nào ở trạng thái này.</p>`;
      return;
    }

    const statusTextMap = {
      new: "ĐƠN MỚI",
      preparing: "ĐANG CHUẨN BỊ",
      delivering: "ĐANG GIAO",
      completed: "HOÀN THÀNH",
      cancelled: "ĐÃ HỦY"
    };

    listBox.innerHTML = filtered.map((ord) => {
      const id = escapeHTML(ord.id);
      const isClosed = ord.status === "completed" || ord.status === "cancelled";
      return `
      <div class="order-card-mgr">
        <div class="order-card-header">
          <div>
            <strong style="font-family:monospace;font-size:15px;">#${id}</strong>
            <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${escapeHTML(formatDate(ord.createdAt))}</span>
            <div style="font-size:13px;margin-top:4px;">
              <strong>${escapeHTML(ord.customerName)}</strong> • ${escapeHTML(ord.customerPhone)} • ${escapeHTML(ord.address)}
            </div>
            ${ord.note ? `<div style="font-size:12px;color:var(--accent-wine);margin-top:2px;">Ghi chú: ${escapeHTML(ord.note)}</div>` : ""}
          </div>
          <span class="order-status-badge ${escapeHTML(ord.status)}">${statusTextMap[ord.status] || escapeHTML(ord.status)}</span>
        </div>

        <div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
          ${(ord.items || []).map((i) => `
            <div>• ${escapeHTML(i.name)} (${escapeHTML(i.specLabel)} — ${escapeHTML(i.cutNote)}) × ${i.qty} = <strong>${formatVND(i.unitPrice * i.qty)}</strong>
              ${i.butcherNote ? `<div style="font-size:12px;color:var(--text-muted);font-style:italic;margin-left:12px;">📝 Ghi chú bếp: ${escapeHTML(i.butcherNote)}</div>` : ""}
            </div>`).join("")}
        </div>

        <div class="order-dispatch-bar">
          <div style="font-weight:800;color:var(--accent-wine);">Tổng: ${formatVND(ord.total)} (${escapeHTML(ord.payment)})</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-dispatch" data-action="print-butcher-slip" data-id="${id}">🖨️ Phiếu đơn hàng</button>
            ${isClosed ? "" : `
            <button type="button" class="btn-dispatch" data-action="cycle-order-status" data-id="${id}">↻ Chuyển trạng thái</button>
            <button type="button" class="btn-dispatch danger" data-action="cancel-order" data-id="${id}">✕ Hủy đơn</button>`}
          </div>
        </div>
      </div>
    `;
    }).join("");
  }

  function renderManagerCatalog() {
    const tbody = document.getElementById("mgr-catalog-tbody");
    if (!tbody) return;

    const kw = (document.getElementById("mgr-inv-search")?.value || "").trim().toLowerCase();
    const list = products.filter((p) =>
      p.name.vi.toLowerCase().includes(kw) ||
      p.name.en.toLowerCase().includes(kw) ||
      getCategoryLabel(p.category).toLowerCase().includes(kw)
    );

    tbody.innerHTML = list.map((prod, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>
          <div style="font-weight:700;">${prod.name.vi}</div>
          <div style="font-size:12px;color:var(--text-muted);">${prod.name.en}</div>
        </td>
        <td>${getCategoryLabel(prod.category)}</td>
        <td style="font-weight:700;color:var(--accent-wine);">
          ${formatVND(prod.price)} <span style="font-weight:500;color:var(--text-muted);">${getProductUnitText(prod, "vi")}</span>
        </td>
      </tr>
    `).join("");
  }

  // =========================================================================
  // 6. SỰ KIỆN TƯƠNG TÁC
  // =========================================================================
  document.addEventListener("click", function (e) {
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
      state.page = 1;
      renderCategories();
      renderProductsGrid();
      if (target.dataset.scroll === "shop") {
        document.getElementById("shop-section")?.scrollIntoView({ behavior: "smooth" });
      }
    } else if (action === "goto-page") {
      state.page = Math.max(1, Number(target.dataset.page) || 1);
      renderProductsGrid();
      document.getElementById("shop-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "apply-price") {
      const slider = document.getElementById("price-slider-input");
      if (slider) state.maxPrice = Number(slider.value);
      state.page = 1;
      renderProductsGrid();
    } else if (action === "reset-filters") {
      state.category = "all";
      state.search = "";
      state.maxPrice = 3500000;
      state.sort = "default";
      state.page = 1;
      const searchInput = document.getElementById("header-search-input");
      if (searchInput) searchInput.value = "";
      const slider = document.getElementById("price-slider-input");
      if (slider) slider.value = "3500000";
      const priceVal = document.getElementById("price-slider-value");
      if (priceVal) priceVal.textContent = formatVND(3500000);
      renderCategories();
      renderProductsGrid();
    } else if (action === "open-product-modal") {
      openProductModal(target.dataset.id);
    } else if (action === "close-product-modal") {
      target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "select-modal-weight") {
      state.modalWeight = Number(target.dataset.weight);
      document.getElementById("weight-opt-500")?.classList.toggle("active", state.modalWeight === 0.5);
      document.getElementById("weight-opt-1000")?.classList.toggle("active", state.modalWeight === 1);
    } else if (action === "modal-qty-delta") {
      state.modalQty = Math.max(1, state.modalQty + Number(target.dataset.delta));
      const qtyEl = document.getElementById("modal-qty-display");
      if (qtyEl) qtyEl.textContent = String(state.modalQty);
    } else if (action === "confirm-modal-add") {
      const cut = document.getElementById("modal-cut-select")?.value || "Giữ nguyên tiêu chuẩn";
      const note = document.getElementById("modal-butcher-note")?.value || "";
      addToCart(state.modalProductId, state.modalWeight, state.modalQty, cut, note);
      target.closest(".modal-backdrop")?.classList.add("hidden");
    } else if (action === "quick-add") {
      addToCart(target.dataset.id, 0.5, 1);
    } else if (action === "remove-cart-item") {
      cart = cart.filter((i) => i.key !== target.dataset.key);
      saveCart();
      renderCart();
    } else if (action === "open-cart") {
      // Ẩn thông báo đặt hàng thành công của lần trước
      document.getElementById("order-success-banner")?.classList.add("hidden");
      document.getElementById("cart-drawer-backdrop")?.classList.remove("hidden");
    } else if (action === "close-cart") {
      document.getElementById("cart-drawer-backdrop")?.classList.add("hidden");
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
      document.getElementById("cart-drawer-backdrop")?.classList.add("hidden");
    } else if (action === "open-manager-route") {
      if (state.isManagerLoggedIn) {
        switchToManagerPortal(true);
      } else {
        document.getElementById("manager-auth-backdrop")?.classList.remove("hidden");
      }
    } else if (action === "cancel-manager-auth") {
      document.getElementById("manager-auth-backdrop")?.classList.add("hidden");
    } else if (action === "go-storefront") {
      switchToManagerPortal(false);
    } else if (action === "manager-logout") {
      API.logout().catch(() => {});
      state.isManagerLoggedIn = false;
      orders = [];
      switchToManagerPortal(false);
    } else if (action === "switch-mgr-tab") {
      state.mgrTab = target.dataset.tab;
      document.querySelectorAll(".mgr-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tab === state.mgrTab);
      });
      ["orders", "catalog"].forEach((t) => {
        document.getElementById(`mgr-tab-${t}`)?.classList.toggle("hidden", t !== state.mgrTab);
      });
    } else if (action === "filter-mgr-orders") {
      state.mgrOrderFilter = target.dataset.status;
      renderManagerOrders();
    } else if (action === "cycle-order-status") {
      const ord = orders.find((o) => o.id === target.dataset.id);
      if (!ord) return;
      // Đơn đã hủy / hoàn thành không chuyển tiếp được (máy chủ cũng chặn)
      if (ord.status === "cancelled" || ord.status === "completed") {
        showToast("Đơn này đã đóng, không thể chuyển trạng thái.");
        return;
      }
      changeOrderStatus(ord.id, "advance");
    } else if (action === "cancel-order") {
      const ord = orders.find((o) => o.id === target.dataset.id);
      if (!ord || ord.status === "cancelled" || ord.status === "completed") return;
      if (confirm(`Xác nhận hủy đơn hàng #${ord.id}?`)) {
        changeOrderStatus(ord.id, "cancel");
      }
    } else if (action === "print-butcher-slip") {
      const ord = orders.find((o) => o.id === target.dataset.id);
      const slipArea = document.getElementById("printable-slip-area");
      if (!ord || !slipArea) return;
      slipArea.textContent =
        `=== PHIẾU ĐƠN HÀNG EMILY FOOD ===\nMã đơn: #${ord.id} | ${formatDate(ord.createdAt)}\nKhách: ${ord.customerName} (${ord.customerPhone})\nGiao nhận: ${ord.address}\n-------------------------------\n` +
        (ord.items || []).map((i) =>
          `- ${i.name}\n  Quy cách: ${i.specLabel} x ${i.qty} | Sơ chế: ${i.cutNote}` +
          (i.butcherNote ? `\n  Ghi chú bếp: ${i.butcherNote}` : "")
        ).join("\n") +
        `\n-------------------------------\nTổng tiền: ${formatVND(ord.total)} (${ord.payment})\nGhi chú: ${ord.note || "Không có"}`;
      document.getElementById("printable-slip-backdrop")?.classList.remove("hidden");
    } else if (action === "trigger-window-print") {
      window.print();
    } else if (action === "copy-slip-text") {
      const text = document.getElementById("printable-slip-area")?.textContent || "";
      navigator.clipboard?.writeText(text);
      showToast("📋 Đã sao chép nội dung phiếu đơn hàng!");
    }
  });

  // Nhấn Esc để đóng modal / giỏ hàng đang mở
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal-backdrop:not(.hidden), .drawer-backdrop:not(.hidden)")
      .forEach((el) => el.classList.add("hidden"));
  });

  document.addEventListener("input", function (e) {
    const action = e.target.dataset.action;
    if (action === "search-input") {
      state.search = e.target.value.trim();
      state.page = 1;
      renderProductsGrid();
    } else if (action === "price-slide") {
      const label = document.getElementById("price-slider-value");
      if (label) label.textContent = formatVND(e.target.value);
    } else if (action === "mgr-inv-search") {
      renderManagerCatalog();
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.dataset.action === "sort-change") {
      state.sort = e.target.value;
      state.page = 1;
      renderProductsGrid();
    }
  });

  document.addEventListener("submit", function (e) {
    const action = e.target.dataset.action;
    if (action === "submit-order") {
      handleOrderSubmit(e);
    } else if (action === "submit-manager-auth") {
      e.preventDefault();
      handleManagerLogin(e.target);
    }
  });

  async function handleManagerLogin(form) {
    const pwInput = document.getElementById("mgr-login-password");
    const errorEl = document.getElementById("mgr-auth-error");
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn?.disabled) return;
    if (submitBtn) submitBtn.disabled = true;

    try {
      await API.login(pwInput?.value || "");
      state.isManagerLoggedIn = true;
      if (pwInput) pwInput.value = "";
      errorEl?.classList.add("hidden");
      document.getElementById("manager-auth-backdrop")?.classList.add("hidden");
      switchToManagerPortal(true);
    } catch (err) {
      if (errorEl) {
        errorEl.textContent = err.message || "Mật khẩu không chính xác!";
        errorEl.classList.remove("hidden");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  // =========================================================================
  // 7. KHỞI TẠO TRANG
  // =========================================================================
  renderCategories();
  renderProductsGrid();
  renderCart();

  (async function initManagerState() {
    const session = await API.detectBackend();
    if (session) {
      state.isManagerLoggedIn = !!session.loggedIn;
    } else {
      // Chế độ demo (không có máy chủ)
      state.isManagerLoggedIn = sessionStorage.getItem("ef_mgr_auth") === "1";
      console.info("[Emily Food] Không tìm thấy máy chủ — đang chạy CHẾ ĐỘ DEMO (đơn hàng lưu trong trình duyệt).");
    }

    if (window.location.hash === "#/quan-ly" && state.isManagerLoggedIn) {
      switchToManagerPortal(true);
    } else {
      switchToManagerPortal(false);
    }
  })();
})();
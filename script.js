(function () {
  "use strict";

  /* --------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (VI / EN)
     -------------------------------------------------------------------- */
  const I18N = {
    vi: {
      top_cold_badge: "❄️ Chuỗi lạnh chuẩn 0°C – 4°C",
      nav_home: "Trang chủ",
      nav_products: "Sản phẩm",
      nav_categories: "Danh mục",
      cat_all: "Tất cả sản phẩm",
      cat_seafood: "Seafood",
      cat_beef: "Thịt Bò",
      cat_vegetarian: "Thực phẩm chay",
      cat_rtc: "Ready to cook",
      cart_btn: "Giỏ hàng",
      search_placeholder: "Tìm Wagyu, Seafood, Chay...",
      hero_kicker: "CHUẨN MỰC BOUTIQUE NHẬP KHẨU CHÍNH NGẠCH",
      hero_title: "Tinh Hoa Thực Phẩm Thượng Hạng & Bữa Ăn Tiện Lợi Chuẩn Vị",
      hero_desc:
        "Tuyển chọn khắt khe Hải sản tươi ngon, Thịt Bò Wagyu thượng hạng, Thực phẩm chay hữu cơ cùng các set Ready to cook sơ chế nghệ nhân — giao lạnh hỏa tốc trong 2 giờ.",
      hero_cta_shop: "Khám phá thực đơn hôm nay",
      hero_cta_quality: "Tiêu chuẩn chuỗi lạnh 0°C",
      hero_feat1_t: "100% Nguồn Gốc Minh Bạch",
      hero_feat1_d: "Đầy đủ C/O kiểm dịch & chứng nhận nhập khẩu chính ngạch",
      hero_feat2_t: "Sơ Chế Chuẩn Nghệ Nhân",
      hero_feat2_d: "Cắt steak, thái lẩu, đóng khay hút chân không theo yêu cầu",
      hero_feat3_t: "Giao Lạnh Hỏa Tốc 2 Giờ",
      hero_feat3_d: "Đóng gói túi giữ nhiệt & đá gel chuyên dụng giữ trọn vị tươi",
      mobile_filter_btn: "Bộ lọc & Giỏ hàng",
      sidebar_cart_title: "Giỏ Hàng Của Bạn",
      cart_empty_short: "Giỏ hàng của bạn đang trống.",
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
      quality_kicker: "CAM KẾT CHẤT LƯỢNG EMILY FOOD",
      quality_title: "Tiêu Chuẩn Tuyển Chọn & Bảo Quản Khắt Khe",
      q1_title: "Nhập Khẩu Chính Ngạch",
      q1_desc: "100% sản phẩm có đầy đủ giấy chứng nhận xuất xứ (C/O), kiểm dịch vệ sinh an toàn thực phẩm.",
      q2_title: "Chuỗi Lạnh Khép Kín 0°C",
      q2_desc: "Duy trì nhiệt độ lý tưởng từ kho mát trung tâm đến tay khách hàng bằng thùng giữ nhiệt & đá gel.",
      q3_title: "Sơ Chế Nghệ Nhân Miễn Phí",
      q3_desc: "Đội ngũ đầu bếp hỗ trợ cắt độ dày steak, thái lát lẩu nướng hoặc đóng khay hút chân không tiện lợi.",
      footer_desc:
        "Cửa hàng thực phẩm thượng hạng chuyên cung cấp Hải sản, Thịt Bò nhập khẩu, Thực phẩm chay và các set Ready to cook chuẩn vị nhà hàng.",
      footer_store_heading: "Thông Tin Cửa Hàng",
      footer_policy_heading: "Dịch Vụ & Chính Sách",
      footer_pol1: "• Giao lạnh hỏa tốc 2H nội thành TP.HCM",
      footer_pol2: "• Miễn phí sơ chế & đóng gói giữ nhiệt",
      footer_pol3: "• Đổi trả 100% nếu sản phẩm không đạt chuẩn tươi ngon",
      footer_pol4: "• Hỗ trợ thanh toán COD & chuyển khoản VietQR",
      mgr_portal_link: "Quản trị nội bộ",
      modal_weight_label: "1. Chọn quy cách trọng lượng:",
      modal_cut_label: "2. Yêu cầu sơ chế (Miễn phí):",
      modal_note_placeholder: "Ghi chú thêm (VD: Hút chân không từng khay 500g...)",
      btn_add_cart: "Thêm vào giỏ hàng",
      drawer_cart_title: "Giỏ Hàng & Thanh Toán",
      order_ok_title: "Đặt hàng thành công!",
      order_continue: "Tiếp tục mua sắm",
      checkout_heading: "Thông Tin Giao Nhận Chuẩn Lạnh",
      deliv_express: "⚡ Giao hỏa tốc 2H",
      deliv_pickup: "🏪 Nhận tại cửa hàng",
      chk_name_ph: "Họ và tên người nhận *",
      chk_phone_ph: "Số điện thoại liên hệ *",
      chk_addr_ph: "Địa chỉ nhận hàng chi tiết (Số nhà, đường, phường/quận) *",
      chk_note_ph: "Ghi chú giao hàng (khung giờ nhận, gọi trước khi giao...)",
      pay_label: "Phương thức thanh toán:",
      pay_cod: "Thanh toán khi nhận hàng (COD)",
      pay_vietqr: "Chuyển khoản nhanh VietQR (Hiển thị mã QR ngay)",
      cold_pack_label: "Đóng gói túi giữ nhiệt & đá gel:",
      free_label: "Miễn phí",
      total_label: "Tổng thanh toán:",
      btn_confirm_order: "Xác nhận đặt hàng",
      cart_empty_drawer: "Chưa có sản phẩm nào trong giỏ hàng của bạn.",
      results_count: "Hiển thị {count} trên {total} sản phẩm",
      in_stock: "Còn {stock}",
      out_of_stock: "Tạm hết hàng",
      quick_add: "+ Thêm nhanh",
      customize_btn: "Tùy chọn",
      toast_added: "✓ Đã thêm vào giỏ hàng!",
      toast_stock_limit: "⚠️ Vượt quá số lượng tồn kho hiện tại ({stock})!",
      chip_category: "Danh mục",
      chip_price: "Giá ≤ {price}",
      chip_search: "Từ khóa: \"{q}\"",
      order_summary_tpl: "Mã đơn {code} đã được ghi nhận. Bộ phận sơ chế Emily Food sẽ liên hệ xác nhận trong ít phút."
    },
    en: {
      top_cold_badge: "❄️ Strict 0°C – 4°C Cold-Chain",
      nav_home: "Home",
      nav_products: "Products",
      nav_categories: "Categories",
      cat_all: "All Products",
      cat_seafood: "Seafood",
      cat_beef: "Premium Beef",
      cat_vegetarian: "Vegetarian Food",
      cat_rtc: "Ready to Cook",
      cart_btn: "Cart",
      search_placeholder: "Search Wagyu, Seafood, Vegan...",
      hero_kicker: "CERTIFIED BOUTIQUE FINE FOODS",
      hero_title: "Exquisite Fine Foods & Chef-Crafted Ready-to-Cook Meals",
      hero_desc:
        "Curated fresh Seafood, authentic Japanese & US Wagyu Beef, organic Vegetarian delicacies, and artisanal Ready-to-Cook meal kits — 2-hour chilled delivery.",
      hero_cta_shop: "Explore Today's Menu",
      hero_cta_quality: "0°C Cold-Chain Standard",
      hero_feat1_t: "100% Traceable Origin",
      hero_feat1_d: "Full C/O quarantine & official import certifications",
      hero_feat2_t: "Artisanal Preparation",
      hero_feat2_d: "Custom steak cuts, hotpot slices & vacuum-sealed trays",
      hero_feat3_t: "2-Hour Chilled Delivery",
      hero_feat3_d: "Insulated thermal bags & gel ice packs lock in peak freshness",
      mobile_filter_btn: "Filters & Cart",
      sidebar_cart_title: "Your Shopping Cart",
      cart_empty_short: "Your cart is currently empty.",
      cart_subtotal: "Subtotal:",
      sidebar_checkout_btn: "Review Cart & Checkout",
      sidebar_cat_title: "Product Categories",
      sidebar_price_title: "Filter by Price",
      price_label: "Max price:",
      btn_filter: "Apply Filter",
      btn_reset: "Reset",
      sort_label: "Sort by:",
      sort_default: "Featured / Default",
      sort_price_asc: "Price: Low to High",
      sort_price_desc: "Price: High to Low",
      empty_title: "No matching products found",
      empty_desc: "Please widen your price range, clear search keywords, or choose another category.",
      btn_view_all: "View all products",
      quality_kicker: "EMILY FOOD QUALITY PROMISE",
      quality_title: "Rigorous Sourcing & Cold-Chain Standards",
      q1_title: "Certified Imports",
      q1_desc: "100% of items carry official Certificate of Origin (C/O) and food safety in ection records.",
      q2_title: "Closed 0°C Cold-Chain",
      q2_desc: "Maintained at optimal temperature from our cold room to your doorstep with thermal packs.",
      q3_title: "Complimentary Custom Prep",
      q3_desc: "Our chefs cut steaks to thickness, slice for hotpot/BBQ, or vacuum-pack to your preference.",
      footer_desc:
        "Boutique fine food purveyor specializing in Seafood, imported Wagyu Beef, Vegetarian delicacies, and chef-prepped Ready-to-Cook kits.",
      footer_store_heading: "Store Information",
      footer_policy_heading: "Service & Policies",
      footer_pol1: "• 2H express chilled delivery across HCMC",
      footer_pol2: "• Complimentary custom prep & thermal packing",
      footer_pol3: "• 100% freshness guarantee & replacement policy",
      footer_pol4: "• Supports COD & instant VietQR bank transfer",
      mgr_portal_link: "Manager Portal",
      modal_weight_label: "1. Select Pack Weight:",
      modal_cut_label: "2. Preparation Style (Complimentary):",
      modal_note_placeholder: "Extra notes (e.g., Vacuum seal in 500g packs...)",
      btn_add_cart: "Add to Cart",
      drawer_cart_title: "Shopping Cart & Checkout",
      order_ok_title: "Order Placed Successfully!",
      order_continue: "Continue Shopping",
      checkout_heading: "Cold-Chain Delivery Information",
      deliv_express: "⚡ 2H Express Delivery",
      deliv_pickup: "🏪 Store Pickup",
      chk_name_ph: "Recipient Full Name *",
      chk_phone_ph: "Contact Phone Number *",
      chk_addr_ph: "Detailed Delivery Address *",
      chk_note_ph: "Delivery notes (preferred time slot, call upon arrival...)",
      pay_label: "Payment Method:",
      pay_cod: "Cash on Delivery (COD)",
      pay_vietqr: "Instant VietQR Transfer (Show QR immediately)",
      cold_pack_label: "Thermal bag & gel ice pack:",
      free_label: "Free",
      total_label: "Total Payment:",
      btn_confirm_order: "Confirm Order",
      cart_empty_drawer: "There are no items in your shopping cart yet.",
      results_count: "Showing {count} of {total} products",
      in_stock: "{stock} in stock",
      out_of_stock: "Out of stock",
      quick_add: "+ Quick Add",
      customize_btn: "Options",
      toast_added: "✓ Added to your cart!",
      toast_stock_limit: "⚠️ Exceeds available stock ({stock})!",
      chip_category: "Category",
      chip_price: "Price ≤ {price}",
      chip_search: "Search: \"{q}\"",
      order_summary_tpl: "Order {code} has been received. Our Emily Food team will confirm shortly."
    }
  };

  /* --------------------------------------------------------------------
     2. DEFAULT SETTINGS, PRODUCTS & APPLICATION STATE
     (Điền thông tin Firebase & VietQR tại đây trước khi đưa lên mạng)
     -------------------------------------------------------------------- */
  const DEFAULT_SETTINGS = {
    storeName: "Emily Food",
    address: "Số 18 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP.HCM",
    hotline: "028 3744 2565",
    hours: "08:00 – 19:00 (Thứ 2 – Chủ Nhật)",
    mgrZalo: "0909123456",
    mgrEmail: "quanly@emilyfood.vn",
    mgrPassword: "admin123",
    bankId: "VCB",
    bankAcc: "",
    bankOwner: "EMILY FOOD",
    // Đổi thành "firebase" và dán firebaseConfig JSON vào firebaseJson khi đưa web lên hosting
    storageMode: "local",
    firebaseJson: "",
    serverApiUrl: ""
  };

  const CATEGORIES = [
    { id: "all", i18nKey: "cat_all" },
    { id: "seafood", i18nKey: "cat_seafood" },
    { id: "beef", i18nKey: "cat_beef" },
    { id: "vegetarian", i18nKey: "cat_vegetarian" },
    { id: "ready-to-cook", i18nKey: "cat_rtc" }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: "ef-beef-01",
      category: "beef",
      emoji: "🥩",
      image: "",
      sellMode: "weight",
      packLabel: "",
      origin: { vi: "Nhật Bản", en: "Japan" },
      name: {
        vi: "Thăn Ngoại Bò Wagyu A5 Miyazaki",
        en: "Miyazaki A5 Wagyu Striploin"
      },
      desc: {
        vi: "Vân mỡ cẩm thạch BMS 10–12 tan chảy ngay đầu lưỡi, cắt steak chuẩn độ dày 2.5cm.",
        en: "BMS 10–12 marbling that melts on the palate, custom cut into 2.5cm steaks."
      },
      price: 3200000,
      oldPrice: 3500000,
      stock: 12,
      cuts: {
        vi: ["Cắt Steak dày 2.5cm", "Thái lát mỏng nướng Yakiniku", "Để nguyên khối (Whole)"],
        en: ["2.5cm Thick Steak Cut", "Thin Yakiniku BBQ Slices", "Whole Block"]
      }
    },
    {
      id: "ef-sea-01",
      category: "seafood",
      emoji: "🐟",
      image: "",
      sellMode: "tray",
      packLabel: "Khay 300g",
      origin: { vi: "Na Uy", en: "Norway" },
      name: {
        vi: "Cá Hồi Na Uy Tươi Chuẩn Sashimi",
        en: "Norwegian Sashimi-Grade Salmon Fillet"
      },
      desc: {
        vi: "Phi lê cá hồi tươi ướp lạnh bay trực tiếp từ Na Uy, đóng khay hút chân không 300g.",
        en: "Air-flown fresh Norwegian salmon fillet, vacuum-sealed in 300g sashimi trays."
      },
      price: 340000,
      oldPrice: null,
      stock: 20,
      cuts: {
        vi: ["Không (Đóng khay tiêu chuẩn)", "Cắt lát Sashimi sẵn"],
        en: ["None (Standard Tray)", "Pre-sliced for Sashimi"]
      }
    },
    {
      id: "ef-beef-02",
      category: "beef",
      emoji: "🥩",
      image: "",
      sellMode: "weight",
      packLabel: "",
      origin: { vi: "Hoa Kỳ", en: "USA" },
      name: {
        vi: "Thăn Nội Bò Mỹ USDA Prime Tenderloin",
        en: "USDA Prime Beef Tenderloin"
      },
      desc: {
        vi: "Phần thịt mềm nhất của bò Mỹ ăn ngũ cốc, lý tưởng cho món áp chảo Rossini.",
        en: "Tenderest cut of grain-fed US Prime beef, ideal for pan-seared filet mignon."
      },
      price: 1650000,
      oldPrice: 1850000,
      stock: 15,
      cuts: {
        vi: ["Cắt Filet Mignon 3cm", "Thái lát lúc lắc", "Để nguyên khối"],
        en: ["3cm Filet Mignon Cut", "Diced Cubes", "Whole Tenderloin"]
      }
    },
    {
      id: "ef-sea-02",
      category: "seafood",
      emoji: "🦐",
      image: "",
      sellMode: "fixed",
      packLabel: "Hộp 500g",
      origin: { vi: "Canada", en: "Canada" },
      name: {
        vi: "Sò Điệp Nhật Hokkaido Size Đại",
        en: "Jumbo Hokkaido Scallops"
      },
      desc: {
        vi: "Cồi sò điệp trắng ngần, ngọt thanh tự nhiên, cấp đông sâu IQF giữ trọn độ giòn.",
        en: "Sweet, firm wild-caught Hokkaido scallops, IQF flash-frozen to lock in ocean sweetness."
      },
      price: 590000,
      oldPrice: 650000,
      stock: 18,
      cuts: {
        vi: ["Không (Hộp tiêu chuẩn 500g)"],
        en: ["None (Standard 500g Box)"]
      }
    },
    {
      id: "ef-veg-01",
      category: "vegetarian",
      emoji: "🥗",
      image: "",
      sellMode: "fixed",
      packLabel: "Hộp 500g (12 cuốn)",
      origin: { vi: "Đà Lạt & Emily Kitchen", en: "Da Lat & Emily Kitchen" },
      name: {
        vi: "Chả Giò Nấm Truffle Đen Chay Thủ Công",
        en: "Artisanal Black Truffle Mushroom Vegan Rolls"
      },
      desc: {
        vi: "Nấm hương rừng, nấm đùi gà Đà Lạt hòa quyện dầu nấm Truffle đen — chiên giòn rụm.",
        en: "Da Lat king oyster & shiitake mushrooms infused with black truffle oil — crispy perfection."
      },
      price: 185000,
      oldPrice: null,
      stock: 25,
      cuts: {
        vi: ["Không (Hộp đóng sẵn 12 cuốn)"],
        en: ["None (Pre-packed 12 Rolls)"]
      }
    },
    {
      id: "ef-rtc-01",
      category: "ready-to-cook",
      emoji: "🍳",
      image: "",
      sellMode: "tray",
      packLabel: "Set 450g (2–3 người)",
      origin: { vi: "Bếp Emily Food", en: "Emily Food Kitchen" },
      name: {
        vi: "Set Bò Lúc Lắc Wagyu Ướp Sốt Tiêu Đen",
        en: "Marinated Wagyu Shaking Beef Meal Kit"
      },
      desc: {
        vi: "Thịt bò Wagyu cắt quân cờ vừa ăn, ướp sẵn sốt tiêu đen thủ công kèm rau củ Đà Lạt — nấu trong 7 phút.",
        en: "Diced Wagyu cubes marinated in house black pepper sauce with Da Lat veggies — ready in 7 minutes."
      },
      price: 345000,
      oldPrice: 390000,
      stock: 15,
      cuts: {
        vi: ["Không (Đóng khay sẵn kèm sốt)"],
        en: ["None (Complete Kit with Sauce)"]
      }
    }
  ];

  const STORAGE_KEYS = {
    LANG: "ef_lang_v3",
    PRODUCTS: "ef_products_v3",
    CART: "ef_cart_v3",
    ORDERS: "ef_orders_v3",
    SETTINGS: "ef_settings_v3",
    MGR_AUTH: "ef_mgr_auth_v3"
  };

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

  const state = {
    currentPage: 1,
    itemsPerPage: 9,
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "vi",
    products: loadJSON(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS),
    cart: loadJSON(STORAGE_KEYS.CART, []),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    settings: Object.assign({}, DEFAULT_SETTINGS, loadJSON(STORAGE_KEYS.SETTINGS, {})),
    isManagerAuthed: sessionStorage.getItem(STORAGE_KEYS.MGR_AUTH) === "1",
    cloudDb: null,
    selectedCategory: "all",
    maxPrice: 5000000,
    pendingPrice: 5000000,
    searchQuery: "",
    sortBy: "default",
    activeProductModalId: null,
    modalWeight: 0.5,
    modalQty: 1,
    deliveryMode: "express",
    mgrTab: "inventory",
    mgrInvSearch: "",
    mgrOrderFilter: "all",
    restockProductId: null,
    uploadedImageBase64: "",
    currentSlipText: ""
  };

  // Nếu DEFAULT_SETTINGS đã cấu hình sẵn Firebase trên code để triển khai bán hàng, ưu tiên kích hoạt ngay
  if (DEFAULT_SETTINGS.storageMode === "firebase" && DEFAULT_SETTINGS.firebaseJson) {
    state.settings.storageMode = "firebase";
    if (!state.settings.firebaseJson) {
      state.settings.firebaseJson = DEFAULT_SETTINGS.firebaseJson;
    }
  }

  /* --------------------------------------------------------------------
     3. UNIFIED AUTO-SAVE ENGINE (LOCAL / FIREBASE / SERVER API)
     -------------------------------------------------------------------- */
  function parseFirebaseConfig(rawInput) {
    if (!rawInput) return null;
    if (typeof rawInput === "object") return rawInput;
    let cleaned = String(rawInput).trim();
    // Hỗ trợ khi người dùng dán cả đoạn "const firebaseConfig = { ... };" từ Firebase Console
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
    try {
      return JSON.parse(cleaned);
    } catch (e) {
      // Chuyển đổi key không có dấu ngoặc kép (VD: apiKey: "...") sang JSON hợp lệ
      const normalized = cleaned
        .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
        .replace(/,\s*}/g, "}");
      return JSON.parse(normalized);
    }
  }

  async function initStorageEngine() {
    updateStorageBadge();

    if (state.settings.storageMode === "firebase" && state.settings.firebaseJson) {
      try {
        const cfg = parseFirebaseConfig(state.settings.firebaseJson);
        if (!cfg || !cfg.projectId) {
          throw new Error("Thiếu projectId trong firebaseConfig");
        }
        if (typeof firebase === "undefined") {
          throw new Error("Chưa tải được thư viện Firebase SDK");
        }
        if (!firebase.apps.length) {
          firebase.initializeApp(cfg);
        }
        state.cloudDb = firebase.firestore();

        // 1. Lắng nghe & đồng bộ Sản phẩm theo thời gian thực
        state.cloudDb.collection("products").onSnapshot((snap) => {
          if (!snap.empty) {
            state.products = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
            renderCategoriesSidebar();
            renderProductsGrid();
            if (state.isManagerAuthed) renderManagerPortal();
          } else {
            autoSaveProducts();
          }
        });

        // 2. Lắng nghe & đồng bộ Đơn hàng theo thời gian thực
        state.cloudDb.collection("orders").onSnapshot((snap) => {
          state.orders = snap.docs.map((d) => ({ code: d.id, ...d.data() }));
          state.orders.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
          if (state.isManagerAuthed) renderManagerPortal();
        });

        // 3. Lắng nghe & đồng bộ Cấu hình cửa hàng (Hotline, VietQR, Mật khẩu) đa thiết bị
        state.cloudDb.collection("settings").doc("store_config").onSnapshot((docSnap) => {
          if (docSnap.exists) {
            const remoteCfg = docSnap.data() || {};
            state.settings = Object.assign({}, state.settings, remoteCfg, {
              storageMode: "firebase",
              firebaseJson: state.settings.firebaseJson
            });
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
            syncStoreInfoUI();
          } else {
            autoSaveSettings();
          }
        });
      } catch (err) {
        console.warn("Firebase config error:", err);
        showToast("⚠️ Lỗi cấu hình Firebase: " + err.message);
      }
    } else if (state.settings.storageMode === "server_api" && state.settings.serverApiUrl) {
      try {
        const res = await fetch(state.settings.serverApiUrl);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.products)) state.products = data.products;
          if (Array.isArray(data.orders)) state.orders = data.orders;
          renderCategoriesSidebar();
          renderProductsGrid();
          if (state.isManagerAuthed) renderManagerPortal();
        }
      } catch (err) {
        console.warn("Server API unreachable, using local cache.");
      }
    }
  }

  function updateStorageBadge() {
    const badge = document.getElementById("mgr-storage-badge");
    if (!badge) return;
    if (state.settings.storageMode === "firebase") {
      badge.textContent = "☁️ Đang đồng bộ Đám mây (Firebase)";
      badge.style.background = "#DBEAFE";
      badge.style.color = "#1E40AF";
    } else if (state.settings.storageMode === "server_api") {
      badge.textContent = "🖥️ Tự động lưu Server API";
      badge.style.background = "#FEF3C7";
      badge.style.color = "#92400E";
    } else {
      badge.textContent = "✓ Tự động lưu (Chế độ nội bộ)";
      badge.style.background = "#DCFCE7";
      badge.style.color = "#166534";
    }
  }

  async function autoSaveProducts() {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
    if (state.settings.storageMode === "firebase" && state.cloudDb) {
      const snap = await state.cloudDb.collection("products").get();
      const currentIds = new Set(state.products.map((p) => String(p.id)));
      const batch = state.cloudDb.batch();
      snap.docs.forEach((doc) => {
        if (!currentIds.has(doc.id)) batch.delete(doc.ref);
      });
      state.products.forEach((item) => {
        batch.set(state.cloudDb.collection("products").doc(String(item.id)), item);
      });
      await batch.commit();
    } else if (state.settings.storageMode === "server_api" && state.settings.serverApiUrl) {
      await fetch(state.settings.serverApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "products", products: state.products })
      }).catch(() => {});
    }
  }

  async function autoSaveOrders() {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
    if (state.settings.storageMode === "firebase" && state.cloudDb) {
      const batch = state.cloudDb.batch();
      state.orders.forEach((ord) => {
        batch.set(state.cloudDb.collection("orders").doc(String(ord.code)), ord);
      });
      await batch.commit();
    } else if (state.settings.storageMode === "server_api" && state.settings.serverApiUrl) {
      await fetch(state.settings.serverApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "orders", orders: state.orders })
      }).catch(() => {});
    }
  }

  async function autoSaveSettings() {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    updateStorageBadge();
    if (state.settings.storageMode === "firebase" && state.cloudDb) {
      await state.cloudDb.collection("settings").doc("store_config").set(state.settings, { merge: true });
    }
  }

  function saveCartLocal() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  }

  /* --------------------------------------------------------------------
     4. HELPERS & FORMATTING
     -------------------------------------------------------------------- */
  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.vi;
    let str = dict[key] || I18N.vi[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(`{${k}}`, vars[k]);
      });
    }
    return str;
  }

  function formatVND(amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + " ₫";
  }

  function getCatLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? t(found.i18nKey) : catId;
  }

  function getUnitLabel(prod) {
    if (prod.sellMode === "tray") {
      return prod.packLabel ? `/ ${prod.packLabel}` : state.lang === "vi" ? "/ khay" : "/ tray";
    }
    if (prod.sellMode === "fixed") {
      return prod.packLabel ? `/ ${prod.packLabel}` : state.lang === "vi" ? "/ gói cố định" : "/ fixed pack";
    }
    return "/ kg";
  }

  function getStockUnitLabel(prod) {
    if (prod.sellMode === "tray") return state.lang === "vi" ? "khay" : "trays";
    if (prod.sellMode === "fixed") return state.lang === "vi" ? "gói" : "packs";
    return "KG";
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function applyLanguage() {
    document.getElementById("lang-btn-vi")?.classList.toggle("active", state.lang === "vi");
    document.getElementById("lang-btn-en")?.classList.toggle("active", state.lang === "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
  }

  function syncStoreInfoUI() {
    const s = state.settings;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || "";
    };

    setText("top-hours-text", s.hours);
    setText("top-hotline-number", s.hotline);
    const hotlineAnchor = document.getElementById("top-hotline-anchor");
    if (hotlineAnchor) hotlineAnchor.href = "tel:" + s.hotline.replace(/\s+/g, "");

    setText("header-store-name", s.storeName);
    setText("footer-store-name", s.storeName);
    setText("footer-copy-name", s.storeName);
    setText("mgr-header-store-name", s.storeName);
    setText("footer-store-address", s.address);
    setText("footer-store-hotline", s.hotline);
    setText("footer-store-hours", s.hours);

    setText("pickup-single-name", s.storeName);
    setText("pickup-single-address", s.address);
    setText("pickup-single-hours", s.hours);

    setVal("cfg-store-name", s.storeName);
    setVal("cfg-store-address", s.address);
    setVal("cfg-store-hotline", s.hotline);
    setVal("cfg-store-hours", s.hours);
    setVal("cfg-mgr-zalo", s.mgrZalo);
    setVal("cfg-mgr-email", s.mgrEmail);
    setVal("cfg-mgr-password", s.mgrPassword);
    setVal("cfg-bank-id", s.bankId);
    setVal("cfg-bank-acc", s.bankAcc);
    setVal("cfg-bank-owner", s.bankOwner);
    setVal("cfg-storage-mode", s.storageMode || "local");
    setVal("cfg-firebase-json", s.firebaseJson);
    setVal("cfg-server-api-url", s.serverApiUrl);

    toggleStorageFields(s.storageMode || "local");
  }

  /* --------------------------------------------------------------------
     5. STOREFRONT RENDERING (CATEGORIES, PRODUCTS, FILTERS)
     -------------------------------------------------------------------- */
  function renderCategoriesSidebar() {
    const listEl = document.getElementById("sidebar-category-list");
    if (!listEl) return;

    listEl.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? state.products.length
          : state.products.filter((p) => p.category === cat.id).length;
      const activeClass = state.selectedCategory === cat.id ? "active" : "";
      return `
        <li>
          <button type="button" class="cat-filter-btn ${activeClass}" data-action="select-category" data-category="${cat.id}">
            <span>${t(cat.i18nKey)}</span>
            <span class="cat-count">${count}</span>
          </button>
        </li>
      `;
    }).join("");
  }

  function getFilteredProducts() {
    let list = state.products.filter((p) => {
      if (state.selectedCategory !== "all" && p.category !== state.selectedCategory) {
        return false;
      }
      if (p.price > state.maxPrice) return false;
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const nameVi = (p.name.vi || "").toLowerCase();
        const nameEn = (p.name.en || "").toLowerCase();
        const origVi = (p.origin?.vi || "").toLowerCase();
        const origEn = (p.origin?.en || "").toLowerCase();
        if (!nameVi.includes(q) && !nameEn.includes(q) && !origVi.includes(q) && !origEn.includes(q)) {
          return false;
        }
      }
      return true;
    });

    if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderProducts() {
  const grid = document.getElementById("product-grid");
  const emptyBox = document.getElementById("empty-products-box");
  const countLabel = document.getElementById("results-count-label");
  const paginationEl = document.getElementById("product-pagination");
  if (!grid) return;

  const filtered = getFilteredProducts();
  const totalItems = filtered.length;
  const perPage = state.itemsPerPage || 9;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

  // Đảm bảo trang hiện tại luôn hợp lệ khi lọc/tìm kiếm
  if (state.currentPage > totalPages) state.currentPage = totalPages;
  if (state.currentPage < 1) state.currentPage = 1;

  const startIndex = (state.currentPage - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedItems = filtered.slice(startIndex, endIndex);

  if (countLabel) {
    if (totalItems === 0) {
      countLabel.textContent = state.lang === "vi" ? "0 sản phẩm" : "0 products";
    } else {
      const showFrom = startIndex + 1;
      const showTo = Math.min(endIndex, totalItems);
      countLabel.textContent = state.lang === "vi"
        ? `Hiển thị ${showFrom}–${showTo} trên ${totalItems} sản phẩm (Trang ${state.currentPage}/${totalPages})`
        : `Showing ${showFrom}–${showTo} of ${totalItems} products (Page ${state.currentPage}/${totalPages})`;
    }
  }

  if (totalItems === 0) {
    grid.innerHTML = "";
    if (paginationEl) paginationEl.innerHTML = "";
    emptyBox?.classList.remove("hidden");
    return;
  }
  emptyBox?.classList.add("hidden");

  grid.innerHTML = paginatedItems.map(prod => {
    const isSea = prod.category === "seafood";
    const unitText = getProductUnitText(prod, state.lang);

    const discountPct = prod.oldPrice && prod.oldPrice > prod.price
      ? Math.round((1 - prod.price / prod.oldPrice) * 100)
      : 0;

    const sellBadge = prod.sellMode === "tray"
      ? `📦 ${prod.packLabel || "Theo khay"}`
      : (prod.sellMode === "fixed" ? `⚖️ ${prod.packLabel || "Cố định"}` : "🔪 Cắt theo yêu cầu");

    // Hiển thị ảnh thật nếu có, nếu chưa có thì hiển thị icon mặc định
    const visualContent = prod.image
      ? `<img src="${prod.image}" alt="${prod.name[state.lang] || prod.name.vi}" class="product-visual-img" loading="lazy" />`
      : `<div style="padding:0 18px;text-align:center;">
           <div style="font-size:38px;margin-bottom:6px;">${isSea ? "🐟" : (prod.category === "vegetarian" ? "🌿" : "🥩")}</div>
           <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${sellBadge}</div>
         </div>`;

    return `
      <article class="product-card">
        <div class="product-visual-box ${isSea ? "sea-theme" : ""}" data-action="open-product-modal" data-id="${prod.id}">
          <div class="product-badges-top">
            <span class="badge-origin">${prod.origin}</span>
            ${discountPct > 0 ? `<span class="badge-sale">-${discountPct}%</span>` : ""}
          </div>
          ${visualContent}
          <div class="badge-stock-bottom">
            <span class="lot-pill">${prod.lot}</span>
          </div>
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
                ${state.lang === "vi" ? "Tùy chọn" : "Options"}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  renderPagination(totalPages);
}

function renderPaginationGrid(totalPages) {
  const paginationEl = document.getElementById("product-pagination");
  if (!paginationEl) return;

  // Nếu chỉ có 1 trang thì ẩn thanh phân trang cho gọn
  if (totalPages <= 1) {
    paginationEl.innerHTML = "";
    return;
  }

  const cur = state.currentPage;
  let html = `
    <button type="button" class="page-btn" data-action="change-page" data-page="${cur - 1}" ${cur === 1 ? "disabled" : ""}>
      ${state.lang === "vi" ? "← Trước" : "← Prev"}
    </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    // Hiển thị trang đầu, trang cuối, và các trang lân cận trang hiện tại
    if (i === 1 || i === totalPages || (i >= cur - 1 && i <= cur + 1)) {
      html += `
        <button type="button" class="page-btn ${i === cur ? "active" : ""}" data-action="change-page" data-page="${i}">
          ${i}
        </button>
      `;
    } else if (i === cur - 2 || i === cur + 2) {
      html += `<span class="page-dots">...</span>`;
    }
  }

  html += `
    <button type="button" class="page-btn" data-action="change-page" data-page="${cur + 1}" ${cur === totalPages ? "disabled" : ""}>
      ${state.lang === "vi" ? "Sau →" : "Next →"}
    </button>
  `;

  paginationEl.innerHTML = html;
}

  /* --------------------------------------------------------------------
     6. CART, CUSTOMIZATION MODAL & CHECKOUT
     -------------------------------------------------------------------- */
  function renderCartUI() {
    const totalCount = state.cart.reduce((s, it) => s + it.qty, 0);
    const subtotal = state.cart.reduce((s, it) => s + it.lineUnitPrice * it.qty, 0);

    document.getElementById("header-cart-count").textContent = totalCount;
    document.getElementById("sidebar-cart-count").textContent = totalCount;
    document.getElementById("sidebar-cart-total").textContent = formatVND(subtotal);
    document.getElementById("drawer-grand-total").textContent = formatVND(subtotal);

    const sideList = document.getElementById("sidebar-cart-list");
    const sideFooter = document.getElementById("sidebar-cart-footer");
    if (state.cart.length === 0) {
      sideList.innerHTML = `<p style="font-size:12.5px;color:var(--text-light);text-align:center;padding:12px 0;">${t("cart_empty_short")}</p>`;
      sideFooter.classList.add("hidden");
    } else {
      sideList.innerHTML = state.cart
        .map((it, idx) => {
          const prod = state.products.find((p) => p.id === it.productId);
          const title = prod ? prod.name[state.lang] || prod.name.vi : it.fallbackName;
          return `
            <div class="mini-cart-item">
              <div>
                <div style="font-weight:700;">${title}</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${it.specLabel} × ${it.qty} • ${formatVND(it.lineUnitPrice * it.qty)}</div>
              </div>
              <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-index="${idx}" title="Remove">✕</button>
            </div>
          `;
        })
        .join("");
      sideFooter.classList.remove("hidden");
    }

    const drawerList = document.getElementById("drawer-cart-items");
    const checkoutForm = document.getElementById("checkout-form");
    if (state.cart.length === 0) {
      drawerList.innerHTML = `<p style="font-size:13.5px;color:var(--text-muted);text-align:center;padding:24px 0;">${t("cart_empty_drawer")}</p>`;
      checkoutForm.classList.add("hidden");
    } else {
      drawerList.innerHTML = state.cart
        .map((it, idx) => {
          const prod = state.products.find((p) => p.id === it.productId);
          const title = prod ? prod.name[state.lang] || prod.name.vi : it.fallbackName;
          return `
            <div class="drawer-cart-item">
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:13.5px;">${title}</strong>
                  <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-index="${idx}">✕</button>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                  ${it.specLabel} • ${it.cut}${it.note ? ` (${it.note})` : ""}
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
                  <div class="qty-stepper" style="height:30px;">
                    <button type="button" class="qty-step-btn" data-action="cart-qty-delta" data-index="${idx}" data-delta="-1">−</button>
                    <span class="qty-step-val" style="font-size:13px;">${it.qty}</span>
                    <button type="button" class="qty-step-btn" data-action="cart-qty-delta" data-index="${idx}" data-delta="1">+</button>
                  </div>
                  <strong style="color:var(--accent-wine);font-size:14px;">${formatVND(it.lineUnitPrice * it.qty)}</strong>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
      checkoutForm.classList.remove("hidden");
    }
  }

  function addToCart(productId, weightFactor, cut, note, qty) {
    const prod = state.products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;

    const isWeight = prod.sellMode === "weight";
    const normalizedWeight = Math.round((Number(weightFactor) || 0.5) * 10) / 10;
    const factor = isWeight ? normalizedWeight : 1;
    const stockDeduction = isWeight ? normalizedWeight : 1;
    const lineUnitPrice = Math.round(prod.price * factor);
    const formattedWeight =
      normalizedWeight >= 1
        ? `${Number(normalizedWeight.toFixed(1))} kg`
        : `${Math.round(normalizedWeight * 1000)}g`;
    const specLabel = isWeight
      ? formattedWeight
      : prod.packLabel || (prod.sellMode === "tray" ? "1 Khay" : "1 Gói");

    const existing = state.cart.find(
      (it) => it.productId === prod.id && it.specLabel === specLabel && it.cut === cut && it.note === note
    );

    const currentUsedStock = state.cart
      .filter((it) => it.productId === prod.id)
      .reduce((sum, it) => sum + it.stockDeduction * it.qty, 0);

    if (currentUsedStock + stockDeduction * qty > prod.stock) {
      showToast(t("toast_stock_limit", { stock: `${prod.stock} ${getStockUnitLabel(prod)}` }));
      return;
    }

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        productId: prod.id,
        fallbackName: prod.name.vi,
        specLabel,
        stockDeduction,
        lineUnitPrice,
        cut,
        note,
        qty
      });
    }

   
   saveCartLocal();
    renderCartUI();
    showToast(t("toast_added"));
  }

  function updateModalWeightPreview(prod) {
    if (!prod || prod.sellMode !== "weight") return;
    const maxKg = Math.max(0.1, Math.min(5.0, Math.floor(Number(prod.stock || 5) * 10) / 10));
    const w = Math.max(0.1, Math.min(maxKg, Math.round((Number(state.modalWeight) || 0.5) * 10) / 10));
    state.modalWeight = w;
    const grams = Math.round(w * 1000);
    const lineTotal = Math.round(prod.price * w * (state.modalQty || 1));

    const kgEl = document.getElementById("modal-slider-kg-text");
    const priceEl = document.getElementById("modal-slider-price-text");
    const sliderEl = document.getElementById("modal-weight-slider");

    if (kgEl) kgEl.innerHTML = `${w.toFixed(1)} kg <small>(${grams}g)</small>`;
    if (priceEl) priceEl.textContent = formatVND(lineTotal);
    if (sliderEl && parseFloat(sliderEl.value) !== w) sliderEl.value = w.toFixed(1);

    document.querySelectorAll(".weight-preset-btn").forEach((btn) => {
      const btnW = parseFloat(btn.getAttribute("data-weight"));
      btn.disabled = btnW > maxKg;
      btn.classList.toggle("active", btnW === w);
    });
  }

  function openProductModal(productId) {
    const prod = state.products.find((p) => p.id === productId);
    if (!prod) return;

    state.activeProductModalId = prod.id;
    state.modalQty = 1;

    const visualBox = document.getElementById("modal-visual-box");
    visualBox.className = "product-modal-visual" + (prod.category === "seafood" ? " sea-theme" : "");

    if (prod.image) {
      visualBox.innerHTML = `<img src="${prod.image}" alt="${prod.name.vi}" class="product-visual-img" style="border-radius:10px;" />`;
    } else {
      visualBox.innerHTML = `
        <div id="modal-emoji-art" style="font-size:74px;">${prod.emoji || "🍽️"}</div>
        <span id="modal-stock-badge" class="stock-pill">${t("in_stock", { stock: `${prod.stock} ${getStockUnitLabel(prod)}` })}</span>
      `;
    }

    document.getElementById("modal-origin-tag").textContent = `${getCatLabel(prod.category)} • ${prod.origin?.[state.lang] || prod.origin?.vi || ""}`;
    document.getElementById("modal-product-title").textContent = prod.name[state.lang] || prod.name.vi;
    document.getElementById("modal-unit-price").textContent = `${formatVND(prod.price)} ${getUnitLabel(prod)}`;
    document.getElementById("modal-product-desc").textContent = prod.desc?.[state.lang] || prod.desc?.vi || "";

    const weightGrid = document.getElementById("modal-weight-grid");
    const weightLabel = document.querySelector('[data-i18n="modal_weight_label"]');

    if (prod.sellMode !== "weight") {
      state.modalWeight = 1;
      weightLabel.textContent =
        prod.sellMode === "tray" ? "1. Quy cách đóng khay sẵn:" : "1. Quy cách khối lượng cố định:";
      weightGrid.innerHTML = `
        <div class="weight-option-btn active" style="grid-column:1/-1;cursor:default;">
          <div style="font-weight:700;font-size:13.5px;">${prod.packLabel || "Đóng gói tiêu chuẩn"}</div>
          <div style="font-size:12px;color:var(--accent-wine);font-weight:600;">${formatVND(prod.price)}</div>
        </div>
      `;
    } else {
      const maxSliderKg = Math.max(0.5, Math.min(5.0, Math.floor(Number(prod.stock || 5) * 10) / 10));
      state.modalWeight = Math.min(0.5, maxSliderKg);
      weightLabel.textContent =
        state.lang === "en"
          ? "1. Slide to choose weight (kg):"
          : "1. Kéo thanh trượt chọn khối lượng (kg):";
      const initGrams = Math.round(state.modalWeight * 1000);
      weightGrid.innerHTML = `
        <div class="weight-slider-box">
          <div class="weight-slider-header">
            <span id="modal-slider-kg-text" class="weight-slider-kg">${state.modalWeight.toFixed(1)} kg <small>(${initGrams}g)</small></span>
            <span id="modal-slider-price-text" class="weight-slider-subtotal">${formatVND(Math.round(prod.price * state.modalWeight))}</span>
          </div>
          <input
            type="range"
            id="modal-weight-slider"
            class="weight-range-input"
            min="0.1"
            max="${maxSliderKg.toFixed(1)}"
            step="0.1"
            value="${state.modalWeight.toFixed(1)}"
            data-action="slide-modal-weight"
          />
          <div class="weight-slider-bounds">
            <span>0.1 kg (100g)</span>
            <span>${(maxSliderKg / 2).toFixed(1)} kg</span>
            <span>${maxSliderKg.toFixed(1)} kg</span>
          </div>
          <div class="weight-preset-row">
            <button type="button" class="weight-preset-btn" data-action="select-modal-weight" data-weight="0.3">300g</button>
            <button type="button" class="weight-preset-btn active" data-action="select-modal-weight" data-weight="0.5">500g</button>
            <button type="button" class="weight-preset-btn" data-action="select-modal-weight" data-weight="1">1 kg</button>
            <button type="button" class="weight-preset-btn" data-action="select-modal-weight" data-weight="2">2 kg</button>
          </div>
        </div>
      `;
      updateModalWeightPreview(prod);
    }

    const cutSelect = document.getElementById("modal-cut-select");
    const cuts = (prod.cuts && prod.cuts[state.lang]) || ["Tiêu chuẩn"];
    cutSelect.innerHTML = cuts.map((c) => `<option value="${c}">${c}</option>`).join("");

    document.getElementById("modal-butcher-note").value = "";
    document.getElementById("modal-qty-display").textContent = "1";
    document.getElementById("product-modal-backdrop").classList.remove("hidden");
  }

  /* --------------------------------------------------------------------
     7. MANAGER PORTAL (#/quan-ly) & PRODUCT CRUD
     -------------------------------------------------------------------- */
  function checkRoute() {
    const isMgrRoute = window.location.hash.startsWith("#/quan-ly");
    const storefrontEl = document.getElementById("storefront-view");
    const managerEl = document.getElementById("manager-view");

    if (isMgrRoute) {
      if (!state.isManagerAuthed) {
        document.getElementById("manager-auth-backdrop").classList.remove("hidden");
        document.getElementById("mgr-auth-error").classList.add("hidden");
        document.getElementById("mgr-login-password").value = "";
      } else {
        storefrontEl.classList.add("hidden");
        managerEl.classList.remove("hidden");
        renderManagerPortal();
      }
    } else {
      managerEl.classList.add("hidden");
      storefrontEl.classList.remove("hidden");
    }
  }

  function handleSellModeChange(mode) {
    const packWrap = document.getElementById("new-prod-pack-wrap");
    const packTitle = document.getElementById("new-prod-pack-title");
    const packInput = document.getElementById("new-prod-pack-label");
    const priceLabel = document.getElementById("new-prod-price-label");
    const stockLabel = document.getElementById("new-prod-stock-label");
    const stockInput = document.getElementById("new-prod-stock");

    if (mode === "weight") {
      packWrap.classList.add("hidden");
      packInput.removeAttribute("required");
      priceLabel.textContent = "Giá bán / KG (₫) *";
      stockLabel.textContent = "Tồn kho (KG) *";
      stockInput.step = "0.5";
    } else if (mode === "tray") {
      packWrap.classList.remove("hidden");
      packInput.setAttribute("required", "required");
      packTitle.textContent = "Quy cách mỗi Khay *";
      packInput.placeholder = "VD: Khay 300g, Set 450g...";
      priceLabel.textContent = "Giá bán / 1 Khay (₫) *";
      stockLabel.textContent = "Số Khay tồn kho *";
      stockInput.step = "1";
    } else {
      packWrap.classList.remove("hidden");
      packInput.setAttribute("required", "required");
      packTitle.textContent = "Khối lượng / Quy cách cố định *";
      packInput.placeholder = "VD: Hộp 500g, Miếng 250g...";
      priceLabel.textContent = "Giá bán / 1 Đơn vị cố định (₫) *";
      stockLabel.textContent = "Số Gói/Hộp tồn kho *";
      stockInput.step = "1";
    }
  }

  function openProductFormModal(editProd = null) {
  const form = document.getElementById("add-product-form");
  const backdrop = document.getElementById("add-product-backdrop") || form?.closest(".modal-backdrop");
  if (!form || !backdrop) return;

  // Đảm bảo luôn có input ẩn #edit-prod-id bên trong form
  let editIdInput = document.getElementById("edit-prod-id");
  if (!editIdInput) {
    editIdInput = document.createElement("input");
    editIdInput.type = "hidden";
    editIdInput.id = "edit-prod-id";
    form.prepend(editIdInput);
  }

  form.reset();
  state.uploadedImageBase64 = "";

  const titleEl = document.getElementById("product-form-modal-title") || backdrop.querySelector("h3");
  const descViEl = document.getElementById("new-prod-desc-vi") || document.getElementById("new-prod-desc");
  const descEnEl = document.getElementById("new-prod-desc-en") || document.getElementById("new-prod-desc");
  const prevWrap = document.getElementById("new-prod-image-preview-wrap");
  const prevImg = document.getElementById("new-prod-image-preview");

  if (editProd) {
    if (titleEl) titleEl.textContent = "✏️ Chỉnh Sửa Sản Phẩm";
    editIdInput.value = String(editProd.id);

    document.getElementById("new-prod-name-vi").value = editProd.name?.vi || "";
    document.getElementById("new-prod-name-en").value = editProd.name?.en || "";
    document.getElementById("new-prod-cat").value = editProd.category || "beef";
    document.getElementById("new-prod-origin").value =
      typeof editProd.origin === "object" ? (editProd.origin.vi || "") : (editProd.origin || "");

    const mode = editProd.sellMode || "weight";
    const sellModeEl = document.getElementById("new-prod-sell-mode");
    if (sellModeEl) {
      sellModeEl.value = mode;
      handleSellModeChange(mode);
    }
    const packEl = document.getElementById("new-prod-pack-label");
    if (packEl) packEl.value = editProd.packLabel || "";

    document.getElementById("new-prod-price").value = editProd.price ?? 0;
    document.getElementById("new-prod-stock").value = editProd.stock ?? 0;

    if (descViEl) {
      descViEl.value = typeof editProd.desc === "object" ? (editProd.desc.vi || "") : (editProd.desc || "");
    }
    if (descEnEl && descEnEl !== descViEl) {
      descEnEl.value = typeof editProd.desc === "object" ? (editProd.desc.en || "") : (editProd.desc || "");
    }

    const urlInput = document.getElementById("new-prod-image-url");
    if (urlInput) urlInput.value = editProd.image || "";
    if (editProd.image && prevWrap && prevImg) {
      prevImg.src = editProd.image;
      prevWrap.classList.remove("hidden");
    } else {
      prevWrap?.classList.add("hidden");
    }
  } else {
    if (titleEl) titleEl.textContent = "+ Thêm Sản Phẩm Mới";
    editIdInput.value = "";
    handleSellModeChange("weight");
    prevWrap?.classList.add("hidden");
  }

  backdrop.classList.remove("hidden");
}

  function renderManagerPortal() {
    updateStorageBadge();
    const lowStockCount = state.products.filter((p) => p.stock <= 3).length;
    const newOrdersCount = state.orders.filter((o) => o.status === "new").length;
    const revenue = state.orders
      .filter((o) => o.status !== "cancelled")
      .reduce((s, o) => s + o.total, 0);

    const lowBadge = document.getElementById("mgr-lowstock-badge");
    lowBadge.textContent = lowStockCount;
    lowBadge.classList.toggle("hidden", lowStockCount === 0);
    document.getElementById("mgr-neworders-badge").textContent = newOrdersCount;

    document.getElementById("mgr-kpi-cards").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Tổng sản phẩm</div>
        <div class="kpi-value">${state.products.length} Sản Phẩm</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Cảnh báo sắp hết (≤ 3)</div>
        <div class="kpi-value wine">${lowStockCount} Sản Phẩm</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Đơn hàng mới</div>
        <div class="kpi-value sea">${newOrdersCount} đơn</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Doanh thu ghi nhận</div>
        <div class="kpi-value">${formatVND(revenue)}</div>
      </div>
    `;

    const kw = state.mgrInvSearch.toLowerCase();
    const filteredProds = state.products.filter(
      (p) =>
        p.name.vi.toLowerCase().includes(kw) ||
        p.name.en.toLowerCase().includes(kw) ||
        (p.origin?.vi || "").toLowerCase().includes(kw)
    );

    document.getElementById("mgr-inventory-tbody").innerHTML = filteredProds
      .map((p) => {
        const sellText =
          p.sellMode === "tray"
            ? `Khay (${p.packLabel || "Chuẩn"})`
            : p.sellMode === "fixed"
            ? `Cố định (${p.packLabel || "Gói"})`
            : "Theo cân (500g/1kg)";
        const stockClass = p.stock <= 0 ? "out" : p.stock <= 3 ? "low" : "";
        return `
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:10px;">
                ${
                  p.image
                    ? `<img src="${p.image}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:8px;border:1px solid var(--border-cream);" />`
                    : `<span style="font-size:24px;">${p.emoji || "🍽️"}</span>`
                }
                <div>
                  <div style="font-weight:700;">${p.name.vi}</div>
                  <div style="font-size:11.5px;color:var(--text-muted);">${p.name.en}</div>
                </div>
              </div>
            </td>
            <td>
              <div style="font-weight:700;font-size:11.5px;color:var(--accent-wine);text-transform:uppercase;">${getCatLabel(p.category)}</div>
              <div style="font-size:12px;color:var(--text-muted);">${p.origin?.vi || ""}</div>
            </td>
            <td style="font-size:12.5px;">${sellText}</td>
            <td style="font-weight:700;">${formatVND(p.price)} <span style="font-size:11px;font-weight:500;color:var(--text-muted);">${getUnitLabel(p)}</span></td>
            <td><span class="stock-pill ${stockClass}">${p.stock} ${getStockUnitLabel(p)}</span></td>
            <td>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn-dispatch" data-action="open-restock-modal" data-id="${p.id}">+ Nhập kho</button>
                <button type="button" class="btn-dispatch" data-action="open-edit-product-modal" data-id="${p.id}">✏️ Sửa</button>
                <button type="button" class="btn-dispatch danger" data-action="delete-product" data-id="${p.id}">🗑️ Xóa</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    const statuses = [
      { id: "all", label: "Tất cả" },
      { id: "new", label: "Đơn mới" },
      { id: "preparing", label: "Đang sơ chế" },
      { id: "delivering", label: "Đang giao" },
      { id: "completed", label: "Hoàn thành" },
      { id: "cancelled", label: "Đã hủy" }
    ];

    document.getElementById("mgr-order-status-pills").innerHTML = statuses
      .map(
        (st) => `
        <button type="button" class="status-pill-btn ${state.mgrOrderFilter === st.id ? "active" : ""}" data-action="filter-mgr-orders" data-status="${st.id}">
          ${st.label}
        </button>
      `
      )
      .join("");

    const visibleOrders =
      state.mgrOrderFilter === "all"
        ? state.orders
        : state.orders.filter((o) => o.status === state.mgrOrderFilter);

    const ordersListEl = document.getElementById("mgr-orders-list");
    if (visibleOrders.length === 0) {
      ordersListEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">Chưa có đơn hàng nào ở mục này.</p>`;
    } else {
      ordersListEl.innerHTML = visibleOrders
        .map((ord) => {
          const statusNames = {
            new: "Mới",
            preparing: "Đang sơ chế",
            delivering: "Đang giao",
            completed: "Hoàn thành",
            cancelled: "Đã hủy"
          };
          return `
            <div class="order-card-mgr">
              <div class="order-card-header">
                <div>
                  <strong style="font-family:monospace;font-size:15px;">#${ord.code}</strong>
                  <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${ord.createdAt}</span>
                  <div style="font-size:13px;margin-top:4px;">
                    <strong>${ord.customerName}</strong> — <a href="tel:${ord.phone}" style="color:var(--accent-sea);">${ord.phone}</a>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-muted);">
                    ${ord.deliveryMode === "pickup" ? "🏪 Nhận tại cửa hàng" : `🚚 Giao đến: ${ord.address}`}
                  </div>
                </div>
                <span class="order-status-badge ${ord.status}">${statusNames[ord.status] || ord.status}</span>
              </div>

              <div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
                ${ord.items
                  .map(
                    (it) =>
                      `<div>• <strong>${it.name}</strong> (${it.specLabel} — ${it.cut}${it.note ? `, ${it.note}` : ""}) × ${it.qty} = <strong>${formatVND(it.lineTotal)}</strong></div>`
                  )
                  .join("")}
                ${ord.orderNote ? `<div style="font-size:12px;color:var(--accent-wine);">Ghi chú khách: ${ord.orderNote}</div>` : ""}
              </div>

              <div class="order-dispatch-bar">
                <div style="font-weight:800;color:var(--accent-wine);">Tổng: ${formatVND(ord.total)} (${ord.payment})</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn-dispatch" data-action="open-slip-modal" data-order-id="${ord.code}">🖨️ Phiếu sơ chế</button>
                  <button type="button" class="btn-dispatch zalo" data-action="dispatch-zalo" data-order-id="${ord.code}">💬 Gửi Zalo QL</button>
                  <button type="button" class="btn-dispatch" data-action="dispatch-email" data-order-id="${ord.code}">✉️ Gửi Email</button>
                  ${ord.status === "new" ? `<button type="button" class="btn-dispatch" data-action="update-order-status" data-order-id="${ord.code}" data-status="preparing">→ Nhận sơ chế</button>` : ""}
                  ${ord.status === "preparing" ? `<button type="button" class="btn-dispatch" data-action="update-order-status" data-order-id="${ord.code}" data-status="delivering">→ Giao hàng</button>` : ""}
                  ${ord.status === "delivering" ? `<button type="button" class="btn-dispatch" data-action="update-order-status" data-order-id="${ord.code}" data-status="completed">✓ Hoàn tất</button>` : ""}
                  ${ord.status !== "cancelled" && ord.status !== "completed" ? `<button type="button" class="btn-dispatch danger" data-action="update-order-status" data-order-id="${ord.code}" data-status="cancelled">Hủy đơn</button>` : ""}
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function toggleStorageFields(mode) {
    document.getElementById("cfg-firebase-wrap")?.classList.toggle("hidden", mode !== "firebase");
    document.getElementById("cfg-server-api-wrap")?.classList.toggle("hidden", mode !== "server_api");
  }

  function buildOrderSlipText(ord) {
    const lines = [
      `=== PHIẾU SƠ CHẾ & ĐÓNG GÓI - ${state.settings.storeName.toUpperCase()} ===`,
      `Mã đơn: #${ord.code} | Thời gian: ${ord.createdAt}`,
      `Khách hàng: ${ord.customerName} - SĐT: ${ord.phone}`,
      `Hình thức: ${ord.deliveryMode === "pickup" ? "Nhận tại cửa hàng" : "Giao hỏa tốc: " + ord.address}`,
      `Thanh toán: ${ord.payment} | Tổng thu: ${formatVND(ord.total)}`,
      `--------------------------------------------------`,
      ...ord.items.map(
        (it, i) =>
          `${i + 1}. ${it.name} (${it.specLabel}) x ${it.qty}\n   -> Sơ chế: ${it.cut}${it.note ? " | Ghi chú: " + it.note : ""}`
      ),
      `--------------------------------------------------`,
      `Ghi chú đơn: ${ord.orderNote || "Không có"}`
    ];
    return lines.join("\n");
  }

  /* --------------------------------------------------------------------
     8. CENTRALIZED EVENT LISTENERS
     -------------------------------------------------------------------- */
  document.addEventListener("click", async (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) {
      if (e.target.classList.contains("modal-backdrop") || e.target.classList.contains("drawer-backdrop")) {
        e.target.classList.add("hidden");
      }
      return;
    }

    const action = target.getAttribute("data-action");

    if (action === "set-lang") {
      state.lang = target.getAttribute("data-lang");
      localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
      applyLanguage();
      renderCategoriesSidebar();
      renderProductsGrid();
      renderCartUI();
      return;
    }

    if (action === "toggle-mobile-nav") {
      document.getElementById("mobile-nav-drawer").classList.toggle("hidden");
      return;
    }

    if (action === "toggle-mobile-sidebar") {
      document.getElementById("shop-sidebar").classList.toggle("mobile-collapsed");
      return;
    }

    if (action === "select-category") {
      state.selectedCategory = target.getAttribute("data-category");
      document.getElementById("mobile-nav-drawer").classList.add("hidden");
      renderCategoriesSidebar();
      renderProductsGrid();
      if (target.getAttribute("data-scroll") === "shop") {
        document.getElementById("shop-section").scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (action === "apply-price") {
      state.maxPrice = state.pendingPrice;
      renderProductsGrid();
      return;
    }

    if (action === "reset-filters") {
      state.selectedCategory = "all";
      state.maxPrice = 5000000;
      state.pendingPrice = 5000000;
      state.searchQuery = "";
      state.sortBy = "default";
      document.getElementById("price-slider-input").value = 5000000;
      document.getElementById("price-slider-value").textContent = formatVND(5000000);
      document.getElementById("desktop-search-input").value = "";
      document.getElementById("mobile-search-input").value = "";
      document.getElementById("sort-select").value = "default";
      document.getElementById("mobile-nav-drawer").classList.add("hidden");
      renderCategoriesSidebar();
      renderProductsGrid();
      return;
    }

    if (action === "quick-add") {
      const prodId = target.getAttribute("data-id");
      const prod = state.products.find((p) => p.id === prodId);
      if (prod) {
        const defaultCut = (prod.cuts && prod.cuts[state.lang] && prod.cuts[state.lang][0]) || "Không";
        addToCart(prod.id, 0.5, defaultCut, "", 1);
      }
      return;
    }

    if (action === "open-product-modal") {
      openProductModal(target.getAttribute("data-id"));
      return;
    }

    if (action === "close-product-modal") {
      document.getElementById("product-modal-backdrop").classList.add("hidden");
      return;
    }

    if (action === "select-modal-weight") {
      state.modalWeight = parseFloat(target.getAttribute("data-weight")) || 0.5;
      const prod = state.products.find((p) => p.id === state.activeProductModalId);
      updateModalWeightPreview(prod);
      return;
    }

    if (action === "modal-qty-delta") {
      const delta = parseInt(target.getAttribute("data-delta"), 10);
      state.modalQty = Math.max(1, state.modalQty + delta);
      document.getElementById("modal-qty-display").textContent = state.modalQty;
      const prod = state.products.find((p) => p.id === state.activeProductModalId);
      updateModalWeightPreview(prod);
      return;
    }

    if (action === "confirm-modal-add") {
      const cut = document.getElementById("modal-cut-select").value;
      const note = document.getElementById("modal-butcher-note").value.trim();
      addToCart(state.activeProductModalId, state.modalWeight, cut, note, state.modalQty);
      document.getElementById("product-modal-backdrop").classList.add("hidden");
      return;
    }

    if (action === "open-cart") {
      document.getElementById("cart-drawer-backdrop").classList.remove("hidden");
      renderCartUI();
      return;
    }

    if (action === "close-cart") {
      document.getElementById("cart-drawer-backdrop").classList.add("hidden");
      return;
    }

    if (action === "remove-cart-item") {
      const idx = parseInt(target.getAttribute("data-index"), 10);
      state.cart.splice(idx, 1);
      saveCartLocal();
      renderCartUI();
      return;
    }

    if (action === "cart-qty-delta") {
      const idx = parseInt(target.getAttribute("data-index"), 10);
      const delta = parseInt(target.getAttribute("data-delta"), 10);
      const item = state.cart[idx];
      if (!item) return;
      const nextQty = item.qty + delta;
      if (nextQty <= 0) {
        state.cart.splice(idx, 1);
      } else {
        const prod = state.products.find((p) => p.id === item.productId);
        if (prod && item.stockDeduction * nextQty > prod.stock) {
          showToast(t("toast_stock_limit", { stock: `${prod.stock} ${getStockUnitLabel(prod)}` }));
          return;
        }
        item.qty = nextQty;
      }
      saveCartLocal();
      renderCartUI();
      return;
    }

    if (action === "set-delivery-mode") {
      state.deliveryMode = target.getAttribute("data-mode");
      document.getElementById("deliv-btn-express").classList.toggle("active", state.deliveryMode === "express");
      document.getElementById("deliv-btn-pickup").classList.toggle("active", state.deliveryMode === "pickup");
      const pickupBox = document.getElementById("single-store-pickup-info");
      const addrWrap = document.getElementById("chk-address-wrap");
      const addrInput = document.getElementById("chk-address");
      if (state.deliveryMode === "pickup") {
        pickupBox.classList.remove("hidden");
        addrWrap.classList.add("hidden");
        addrInput.removeAttribute("required");
      } else {
        pickupBox.classList.add("hidden");
        addrWrap.classList.remove("hidden");
        addrInput.setAttribute("required", "required");
      }
      return;
    }

    if (action === "dismiss-order-success") {
      document.getElementById("order-success-banner").classList.add("hidden");
      document.getElementById("cart-drawer-backdrop").classList.add("hidden");
      return;
    }

    // Manager Portal Actions
    if (action === "open-manager-route") {
      window.location.hash = "#/quan-ly";
      checkRoute();
      return;
    }

    if (action === "cancel-manager-auth") {
      document.getElementById("manager-auth-backdrop").classList.add("hidden");
      if (window.location.hash.startsWith("#/quan-ly")) {
        window.location.hash = "#/cua-hang";
      }
      return;
    }

    if (action === "go-storefront") {
      window.location.hash = "#/cua-hang";
      checkRoute();
      return;
    }

    if (action === "manager-logout") {
      state.isManagerAuthed = false;
      sessionStorage.removeItem(STORAGE_KEYS.MGR_AUTH);
      window.location.hash = "#/cua-hang";
      checkRoute();
      return;
    }

    if (action === "switch-mgr-tab") {
      state.mgrTab = target.getAttribute("data-tab");
      document.querySelectorAll(".mgr-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-tab") === state.mgrTab);
      });
      document.getElementById("mgr-tab-inventory").classList.toggle("hidden", state.mgrTab !== "inventory");
      document.getElementById("mgr-tab-orders").classList.toggle("hidden", state.mgrTab !== "orders");
      document.getElementById("mgr-tab-settings").classList.toggle("hidden", state.mgrTab !== "settings");
      return;
    }

    if (action === "open-restock-modal") {
      const prod = state.products.find((p) => p.id === target.getAttribute("data-id"));
      if (!prod) return;
      state.restockProductId = prod.id;
      document.getElementById("restock-product-name").textContent = `${prod.name.vi} (Hiện còn: ${prod.stock} ${getStockUnitLabel(prod)})`;
      document.getElementById("restock-modal-backdrop").classList.remove("hidden");
      return;
    }

    if (action === "close-restock-modal") {
      document.getElementById("restock-modal-backdrop").classList.add("hidden");
      return;
    }

    if (action === "open-add-product-modal") {
      openProductFormModal(null);
      return;
    }

    if (action === "open-edit-product-modal") {
      const prod = state.products.find((p) => p.id === target.getAttribute("data-id"));
      if (prod) openProductFormModal(prod);
      return;
    }

    if (action === "close-add-product-modal") {
      document.getElementById("add-product-backdrop").classList.add("hidden");
      return;
    }

    if (action === "clear-new-prod-image") {
      state.uploadedImageBase64 = "";
      document.getElementById("new-prod-image-url").value = "";
      document.getElementById("new-prod-image-file").value = "";
      document.getElementById("new-prod-image-preview-wrap").classList.add("hidden");
      return;
    }

    if (action === "delete-product") {
      const prodId = target.getAttribute("data-id");
      const idx = state.products.findIndex((p) => p.id === prodId);
      if (idx === -1) return;
      const targetProd = state.products[idx];
      if (!confirm(`Bạn có chắc muốn xóa "${targetProd.name.vi}" khỏi danh mục?`)) return;

      state.products.splice(idx, 1);
      state.cart = state.cart.filter((it) => it.productId !== prodId);
      saveCartLocal();
      await autoSaveProducts();
      renderCategoriesSidebar();
      renderProductsGrid();
      renderCartUI();
      renderManagerPortal();
      showToast(`🗑️ Đã xóa "${targetProd.name.vi}" và cập nhật hệ thống!`);
      return;
    }

    if (action === "filter-mgr-orders") {
      state.mgrOrderFilter = target.getAttribute("data-status");
      renderManagerPortal();
      return;
    }

    if (action === "update-order-status") {
      const code = target.getAttribute("data-order-id");
      const nextStatus = target.getAttribute("data-status");
      const ord = state.orders.find((o) => o.code === code);
      if (!ord) return;

      if (nextStatus === "cancelled" && ord.status !== "cancelled") {
        ord.items.forEach((it) => {
          const prod = state.products.find((p) => p.id === it.productId);
          if (prod) {
            prod.stock = Math.round((prod.stock + (it.stockDeduction || 1) * it.qty) * 100) / 100;
          }
        });
        await autoSaveProducts();
        renderProductsGrid();
      }

      ord.status = nextStatus;
      await autoSaveOrders();
      renderManagerPortal();
      showToast(`✓ Đã cập nhật trạng thái đơn #${code}`);
      return;
    }

    if (action === "open-slip-modal") {
      const ord = state.orders.find((o) => o.code === target.getAttribute("data-order-id"));
      if (!ord) return;
      state.currentSlipText = buildOrderSlipText(ord);
      document.getElementById("printable-slip-area").textContent = state.currentSlipText;
      document.getElementById("slip-modal-backdrop").classList.remove("hidden");
      return;
    }

    if (action === "close-slip-modal") {
      document.getElementById("slip-modal-backdrop").classList.add("hidden");
      return;
    }

    if (action === "trigger-window-print") {
      window.print();
      return;
    }

    if (action === "copy-slip-text") {
      if (navigator.clipboard && state.currentSlipText) {
        await navigator.clipboard.writeText(state.currentSlipText);
        showToast("📋 Đã sao chép phiếu pha lóc vào bộ nhớ tạm!");
      }
      return;
    }

    if (action === "dispatch-zalo") {
      const ord = state.orders.find((o) => o.code === target.getAttribute("data-order-id"));
      if (!ord) return;
      const text = buildOrderSlipText(ord);
      if (navigator.clipboard) await navigator.clipboard.writeText(text).catch(() => {});
      const zaloPhone = state.settings.mgrZalo.replace(/\D/g, "");
      window.open(`https://zalo.me/${zaloPhone}`, "_blank");
      showToast("💬 Đã chép chi tiết đơn & mở Zalo Quản lý!");
      return;
    }

    if (action === "dispatch-email") {
      const ord = state.orders.find((o) => o.code === target.getAttribute("data-order-id"));
      if (!ord) return;
      const subject = encodeURIComponent(`[Emily Food] Đơn hàng mới #${ord.code}`);
      const body = encodeURIComponent(buildOrderSlipText(ord));
      window.location.href = `mailto:${state.settings.mgrEmail}?subject=${subject}&body=${body}`;
      return;
    }

    if (action === "export-backup-json") {
      const backup = {
        exportedAt: new Date().toISOString(),
        settings: state.settings,
        products: state.products,
        orders: state.orders
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `emily-food-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("⬇️ Đã tải tệp sao lưu dữ liệu!");
    }
  });

  // Input events (Search, Price slider, URL preview)
  document.addEventListener("input", (e) => {
    const action = e.target.getAttribute("data-action");

    if (action === "search-input") {
      state.searchQuery = e.target.value.trim();
      const otherId = e.target.id === "desktop-search-input" ? "mobile-search-input" : "desktop-search-input";
      const otherEl = document.getElementById(otherId);
      if (otherEl) otherEl.value = e.target.value;
      renderProductsGrid();
    }

    if (action === "price-slide") {
      state.pendingPrice = Number(e.target.value);
      document.getElementById("price-slider-value").textContent = formatVND(state.pendingPrice);
    }

    if (action === "slide-modal-weight") {
      state.modalWeight = parseFloat(e.target.value) || 0.5;
      const prod = state.products.find((p) => p.id === state.activeProductModalId);
      updateModalWeightPreview(prod);
    }

    if (action === "mgr-inv-search") {
      state.mgrInvSearch = e.target.value.trim();
      renderManagerPortal();
    }

    if (action === "preview-new-prod-url") {
      const url = e.target.value.trim();
      const wrap = document.getElementById("new-prod-image-preview-wrap");
      const img = document.getElementById("new-prod-image-preview");
      if (url) {
        state.uploadedImageBase64 = "";
        img.src = url;
        document.getElementById("new-prod-image-status").textContent = "Xem trước ảnh từ đường dẫn";
        wrap.classList.remove("hidden");
      } else if (!state.uploadedImageBase64) {
        wrap.classList.add("hidden");
      }
    }
  });

  // Change events (Sort, Sell mode, File image upload, Payment, Storage mode)
  document.addEventListener("change", (e) => {
    const action = e.target.getAttribute("data-action");

    if (action === "sort-change") {
      state.sortBy = e.target.value;
      renderProductsGrid();
    }

    if (action === "change-sell-mode") {
      handleSellModeChange(e.target.value);
    }

    if (action === "upload-new-prod-image") {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        state.uploadedImageBase64 = ev.target.result;
        document.getElementById("new-prod-image-preview").src = state.uploadedImageBase64;
        document.getElementById("new-prod-image-status").textContent = `Đã chọn tệp: ${file.name}`;
        document.getElementById("new-prod-image-preview-wrap").classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    }

    if (action === "change-payment-method") {
      document.getElementById("checkout-vietqr-hint").classList.toggle("hidden", e.target.value !== "VietQR");
    }

    if (action === "change-storage-mode") {
      toggleStorageFields(e.target.value);
    }
  });

  // Form Submissions
  document.addEventListener("submit", async (e) => {
    const action = e.target.getAttribute("data-action");
    if (!action) return;
    e.preventDefault();

    if (action === "submit-order") {
      if (state.cart.length === 0) return;

      const customerName = document.getElementById("chk-name").value.trim();
      const phone = document.getElementById("chk-phone").value.trim();
      const address = document.getElementById("chk-address").value.trim();
      const orderNote = document.getElementById("chk-note").value.trim();
      const payment = document.getElementById("chk-payment").value;

      const orderItems = state.cart.map((it) => {
        const prod = state.products.find((p) => p.id === it.productId);
        if (prod) {
          prod.stock = Math.max(0, Math.round((prod.stock - it.stockDeduction * it.qty) * 100) / 100);
        }
        return {
          productId: it.productId,
          name: prod ? prod.name[state.lang] || prod.name.vi : it.fallbackName,
          specLabel: it.specLabel,
          stockDeduction: it.stockDeduction,
          qty: it.qty,
          cut: it.cut,
          note: it.note,
          lineTotal: it.lineUnitPrice * it.qty
        };
      });

      const total = orderItems.reduce((s, it) => s + it.lineTotal, 0);
      const orderCode = "EF-" + Math.floor(100000 + Math.random() * 900000);
      const now = new Date().toLocaleString("vi-VN");

      state.orders.unshift({
        code: orderCode,
        timestamp: Date.now(),
        createdAt: now,
        customerName,
        phone,
        deliveryMode: state.deliveryMode,
        address,
        orderNote,
        payment,
        items: orderItems,
        total,
        status: "new"
      });

      await autoSaveOrders();
      await autoSaveProducts();

      state.cart = [];
      saveCartLocal();
      renderCartUI();
      renderProductsGrid();

      document.getElementById("order-ok-code").textContent = orderCode;
      document.getElementById("order-ok-summary").textContent = t("order_summary_tpl", { code: orderCode });

      const qrBox = document.getElementById("order-ok-vietqr");
      if (payment === "VietQR" && state.settings.bankId && state.settings.bankAcc) {
        const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(state.settings.bankId)}-${encodeURIComponent(state.settings.bankAcc)}-compact2.png?amount=${total}&addInfo=${encodeURIComponent(orderCode)}&accountName=${encodeURIComponent(state.settings.bankOwner || "")}`;
        qrBox.innerHTML = `
          <div style="background:#fff;padding:12px;border-radius:10px;text-align:center;border:1px solid #86efac;">
            <div style="font-weight:700;margin-bottom:6px;color:#1e2220;">Quét mã VietQR để thanh toán ${formatVND(total)}</div>
            <img src="${qrUrl}" alt="VietQR" style="max-width:210px;margin:0 auto;display:block;" />
            <div style="font-size:11.5px;color:#5a615d;margin-top:6px;">Nội dung CK: <strong>${orderCode}</strong></div>
          </div>
        `;
        qrBox.classList.remove("hidden");
      } else {
        qrBox.classList.add("hidden");
      }

      document.getElementById("order-success-banner").classList.remove("hidden");
      e.target.reset();
      document.getElementById("checkout-vietqr-hint").classList.add("hidden");
      return;
    }

    if (action === "submit-manager-auth") {
      const pwd = document.getElementById("mgr-login-password").value;
      if (pwd === state.settings.mgrPassword) {
        state.isManagerAuthed = true;
        sessionStorage.setItem(STORAGE_KEYS.MGR_AUTH, "1");
        document.getElementById("manager-auth-backdrop").classList.add("hidden");
        checkRoute();
      } else {
        document.getElementById("mgr-auth-error").classList.remove("hidden");
      }
      return;
    }

    if (action === "submit-restock") {
      const prod = state.products.find((p) => p.id === state.restockProductId);
      if (!prod) return;
      const addQty = parseFloat(document.getElementById("restock-kg-input").value) || 0;
      prod.stock = Math.round((prod.stock + addQty) * 100) / 100;
      await autoSaveProducts();
      document.getElementById("restock-modal-backdrop").classList.add("hidden");
      renderManagerPortal();
      renderProductsGrid();
      showToast(`✓ Đã nhập thêm ${addQty} ${getStockUnitLabel(prod)} cho ${prod.name.vi} và tự động lưu!`);
      return;
    }

    if (action === "submit-new-product") {
  const editId = (document.getElementById("edit-prod-id")?.value || "").trim();
  const cat = document.getElementById("new-prod-cat").value;
  const sellMode = document.getElementById("new-prod-sell-mode").value;
  const packLabel = sellMode === "weight" ? "" : document.getElementById("new-prod-pack-label").value.trim();

  const descViEl = document.getElementById("new-prod-desc-vi") || document.getElementById("new-prod-desc");
  const descEnEl = document.getElementById("new-prod-desc-en") || document.getElementById("new-prod-desc");
  const descVi = descViEl ? descViEl.value.trim() : "";
  const descEn = descEnEl ? descEnEl.value.trim() : descVi;

  const urlImg = document.getElementById("new-prod-image-url")?.value.trim() || "";
  const finalImage = state.uploadedImageBase64 || urlImg;

  const emojiMap = {
    seafood: "🦐",
    beef: "🥩",
    vegetarian: "🥗",
    "ready-to-cook": "🍱"
  };

  if (editId) {
    const existing = state.products.find((p) => String(p.id) === String(editId));
    if (existing) {
      if (typeof existing.name !== "object" || !existing.name) existing.name = { vi: "", en: "" };
      if (typeof existing.origin !== "object" || !existing.origin) existing.origin = { vi: "", en: "" };
      if (typeof existing.desc !== "object" || !existing.desc) existing.desc = { vi: "", en: "" };

      existing.name.vi = document.getElementById("new-prod-name-vi").value.trim();
      existing.name.en = document.getElementById("new-prod-name-en").value.trim();
      existing.category = cat;
      existing.origin.vi = document.getElementById("new-prod-origin").value.trim();
      existing.origin.en = document.getElementById("new-prod-origin").value.trim();
      existing.sellMode = sellMode;
      existing.packLabel = packLabel;
      existing.price = Number(document.getElementById("new-prod-price").value);
      existing.stock = parseFloat(document.getElementById("new-prod-stock").value);
      existing.desc.vi = descVi;
      existing.desc.en = descEn;
      existing.image = finalImage;

      await autoSaveProducts();
      showToast(`✓ Đã cập nhật "${existing.name.vi}" và tự động lưu!`);
    }
  } else {
    const newProd = {
      id: "ef-" + Date.now(),
      category: cat,
      emoji: emojiMap[cat] || "🍽️",
      image: finalImage,
      sellMode,
      packLabel,
      origin: {
        vi: document.getElementById("new-prod-origin").value.trim(),
        en: document.getElementById("new-prod-origin").value.trim()
      },
      name: {
        vi: document.getElementById("new-prod-name-vi").value.trim(),
        en: document.getElementById("new-prod-name-en").value.trim()
      },
      desc: {
        vi: descVi || "Sản phẩm tuyển chọn chuẩn Emily Food.",
        en: descEn || "Curated premium item by Emily Food."
      },
      price: Number(document.getElementById("new-prod-price").value),
      stock: parseFloat(document.getElementById("new-prod-stock").value),
      cuts: {
        vi: ["Không (Giữ nguyên tiêu chuẩn)", "Hút chân không bổ sung"],
        en: ["None (Standard pack)", "Extra vacuum seal"]
      }
    };
    state.products.unshift(newProd);
    await autoSaveProducts();
    showToast(`✓ Đã đăng bán "${newProd.name.vi}" và tự động lưu!`);
  }

  document.getElementById("edit-prod-id").value = "";
  document.getElementById("add-product-backdrop")?.classList.add("hidden");
  e.target.reset();
  state.uploadedImageBase64 = "";
  renderManagerPortal();
  renderCategoriesSidebar();
  renderProductsGrid();
  return;
}

    if (action === "save-store-settings") {
      state.settings.storeName = document.getElementById("cfg-store-name").value.trim();
      state.settings.address = document.getElementById("cfg-store-address").value.trim();
      state.settings.hotline = document.getElementById("cfg-store-hotline").value.trim();
      state.settings.hours = document.getElementById("cfg-store-hours").value.trim();
      state.settings.mgrZalo = document.getElementById("cfg-mgr-zalo").value.trim();
      state.settings.mgrEmail = document.getElementById("cfg-mgr-email").value.trim();
      state.settings.mgrPassword = document.getElementById("cfg-mgr-password").value.trim();
      state.settings.bankId = document.getElementById("cfg-bank-id").value.trim();
      state.settings.bankAcc = document.getElementById("cfg-bank-acc").value.trim();
      state.settings.bankOwner = document.getElementById("cfg-bank-owner").value.trim();
      state.settings.storageMode = document.getElementById("cfg-storage-mode").value;
      state.settings.firebaseJson = document.getElementById("cfg-firebase-json").value.trim();
      state.settings.serverApiUrl = document.getElementById("cfg-server-api-url").value.trim();

      await autoSaveSettings();
      syncStoreInfoUI();
      await initStorageEngine();
      showToast("✓ Đã lưu cấu hình cửa hàng & kết nối server!");
    }
  });

  window.addEventListener("hashchange", checkRoute);

  /* --------------------------------------------------------------------
     9. INITIALIZE APPLICATION
     -------------------------------------------------------------------- */
  syncStoreInfoUI();
  applyLanguage();
  renderCategoriesSidebar();
  renderProductsGrid();
  renderCartUI();
  initStorageEngine();
  checkRoute();
})();
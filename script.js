// 1. Khởi tạo kết nối Firebase (Thay bằng thông số của bạn ở Bước 1)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 2. Lắng nghe thay đổi Sản phẩm & Tồn kho theo thời gian thực (Realtime)
db.collection("products").onSnapshot((snapshot) => {
  products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  renderShopGrid();       // Cập nhật lại giao diện khách hàng
  renderManagerInventory(); // Cập nhật lại bảng kho ở #/quan-ly
});

// 3. Hàm Thêm sản phẩm mới (Dùng cho form #add-product-form)
async function saveNewProductToCloud(productData) {
  await db.collection("products").add(productData);
}

// 4. Hàm Nhập kho / Cập nhật lô (Dùng cho form #restock-form)
async function updateProductStockInCloud(productId, newStock, newLot) {
  await db.collection("products").doc(productId).update({
    stock: newStock,
    lot: newLot
  });
}

// 5. Hàm Gửi đơn hàng & Tự động trừ tồn kho (Dùng cho form #checkout-form)
async function submitOrderToCloud(orderData, cartItems) {
  const batch = db.batch();
  
  // Tạo đơn hàng mới
  const orderRef = db.collection("orders").doc();
  batch.set(orderRef, {
    ...orderData,
    status: "new",
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  // Trừ tồn kho tương ứng cho từng sản phẩm trong giỏ
  cartItems.forEach(item => {
    const prodRef = db.collection("products").doc(item.productId);
    const totalKgDeducted = item.weight * item.qty;
    batch.update(prodRef, {
      stock: firebase.firestore.FieldValue.increment(-totalKgDeducted)
    });
  });

  await batch.commit(); // Thực thi đồng thời cả tạo đơn và trừ kho
}

// 6. Hàm Lưu cấu hình cửa hàng (Dùng cho form #mgr-settings-form)
async function saveStoreSettingsToCloud(settingsData) {
  await db.collection("settings").doc("store_config").set(settingsData, { merge: true });
}
/* ==========================================================================
   1. DỮ LIỆU MẶC ĐỊNH & CẤU HÌNH CỬA HÀNG EMILY FOOD
   ========================================================================== */
const DEFAULT_STORE = {
  name: "Emily Food",
  address: "Số 18 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP.HCM",
  hotline: "028 3744 2565",
  hours: "08:00 – 19:00 (Thứ 2 – Chủ Nhật)",
  managerZalo: "0909123456",
  managerEmail: "quanly@emilyfood.vn",
  managerPassword: "admin123"
};

/* === DEFAULT_PRODUCTS_START === */
const DEFAULT_PRODUCTS = [
  {
    id: "ef-sea-01",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Na Uy (Lerøy Fresh)",
    lot: "LOT-NO902",
    price: 790000,
    oldPrice: 880000,
    stock: 19.0,
    isPromo: true,
    image: "image/Cá hồi tươi Nauy.png",
    name: {
      vi: "Phi Lê Cá Hồi Na Uy Tươi Chuẩn Sashimi",
      en: "Fresh Norwegian Salmon Fillet (Sashimi Grade)"
    },
    desc: {
      vi: "Cá hồi tươi bay đường hàng không mỗi ngày, thịt cam hồng săn chắc, giàu Omega-3 ăn sống Sashimi.",
      en: "Air-flown daily fresh Norwegian salmon, vibrant orange flesh rich in Omega-3 for Sashimi."
    },
    cuts: {
      vi: ["Phi lê nguyên miếng còn da", "Phi lê lóc da sạch xương", "Cắt lát Sashimi kèm gừng hồng & mù tạt", "Cắt khúc áp chảo (200g/khúc)"],
      en: ["Skin-On Whole Fillet", "Skinless & Pin-Boned Fillet", "Sliced Sashimi with Wasabi & Ginger", "Pan-Sear Portions (200g/pc)"]
    }
  },
  {
    id: "ef-sea-02",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Nhật Bản / Địa Trung Hải",
    lot: "LOT-JP885",
    price: 1650000,
    oldPrice: 1850000,
    stock: 11.5,
    isPromo: true,
    image: "image/Bụng cá ngừ vây xanh.png",
    name: {
      vi: "Bụng Cá Ngừ Vây Xanh (Otoro / Chutoro Sashimi)",
      en: "Bluefin Tuna Belly (Otoro / Chutoro Sashimi)"
    },
    desc: {
      vi: "Phần bụng cá ngừ vây xanh vân mỡ béo ngậy thượng hạng, tan mềm trong miệng cho thực đơn Sashimi cao cấp.",
      en: "Prized bluefin tuna belly with rich marbling that melts on the palate for luxury Sashimi."
    },
    cuts: {
      vi: ["Nguyên khối Sashimi hút chân không", "Cắt lát dày Sashimi chuẩn Nhật"],
      en: ["Whole Sashimi Block", "Thick Japanese Sashimi Slices"]
    }
  },
  {
    id: "ef-sea-03",
    category: "seafood",
    sellMode: "tray",
    packLabel: "Khay 300g",
    origin: "Nhật Bản (Hokkaido)",
    lot: "LOT-JP514",
    price: 540000,
    oldPrice: null,
    stock: 14,
    isPromo: false,
    image: "image/Cồi sò điệp baby.png",
    name: {
      vi: "Cồi Sò Điệp Nhật Hokkaido Sashimi",
      en: "Hokkaido Scallop Adductor (300g Tray)"
    },
    desc: {
      vi: "Cồi sò điệp ngọt thanh tự nhiên, cấp đông sâu chuẩn Nhật, ngon nhất khi ăn Sashimi hoặc áp chảo bơ tỏi.",
      en: "Sweet Hokkaido scallops flash-frozen at peak freshness for Sashimi or garlic butter searing."
    },
    cuts: {
      vi: ["Giữ nguyên khay đóng sẵn", "Rã đông mát trước khi giao 1 giờ"],
      en: ["Original Sealed Tray", "Chilled Thaw 1h Before Delivery"]
    }
  },
  {
    id: "ef-sea-04",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 100g",
    origin: "Nhật Bản (Hokkaido)",
    lot: "LOT-JP601",
    price: 690000,
    oldPrice: 760000,
    stock: 10,
    isPromo: true,
    image: "image/Trứng cầu gai - Uni 100g.png",
    name: {
      vi: "Trứng Cầu Gai Nhật Bản (Uni Hokkaido 100g)",
      en: "Japanese Sea Urchin Uni Tray (100g)"
    },
    desc: {
      vi: "Gạch nhum biển tươi béo ngậy, vị ngọt hậu đậm đà đặc trưng của vùng biển lạnh Hokkaido.",
      en: "Creamy, sweet ocean-fresh sea urchin roe harvested from cold Hokkaido waters."
    },
    cuts: {
      vi: ["Nguyên khay gỗ / hộp chuẩn Sashimi"],
      en: ["Original Sashimi Grade Box"]
    }
  },
  {
    id: "ef-sea-05",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 250g",
    origin: "Nhật Bản (Hokkaido)",
    lot: "LOT-JP612",
    price: 580000,
    oldPrice: null,
    stock: 15,
    isPromo: false,
    image: "image/Trứng cá hồi Nhật 250g.png",
    name: {
      vi: "Trứng Cá Hồi Nhật Bản Ikura (Hộp 250g)",
      en: "Japanese Ikura Salmon Roe (250g Box)"
    },
    desc: {
      vi: "Từng hạt trứng cá hồi căng mọng óng ánh, ướp nước tương Dashi truyền thống chuẩn vị Nhật.",
      en: "Plump, glistening salmon roe marinated in traditional Japanese Dashi soy."
    },
    cuts: {
      vi: ["Nguyên hộp 250g bảo quản lạnh"],
      en: ["Original 250g Chilled Box"]
    }
  },
  {
    id: "ef-sea-06",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 250g",
    origin: "Nhật Bản (Fukuoka)",
    lot: "LOT-JP625",
    price: 360000,
    oldPrice: null,
    stock: 12,
    isPromo: false,
    image: "image/Trứng cá tuyết Mentaiko.png",
    name: {
      vi: "Trứng Cá Tuyết Cay Nhật Bản Mentaiko",
      en: "Japanese Spicy Cod Roe Mentaiko"
    },
    desc: {
      vi: "Trứng cá tuyết ướp gia vị cay dịu đậm đà, dùng kèm cơm nóng, mì Ý Mentaiko hoặc bánh mì nướng.",
      en: "Savory mildly spiced cod roe, ideal for steamed rice, Mentaiko pasta, or toasted baguette."
    },
    cuts: {
      vi: ["Nguyên hộp đóng gói Nhật Bản"],
      en: ["Original Japanese Sealed Pack"]
    }
  },
  {
    id: "ef-sea-07",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Pháp (Đại Tây Dương)",
    lot: "LOT-FR301",
    price: 920000,
    oldPrice: 1050000,
    stock: 13.5,
    isPromo: true,
    image: "image/Cá tuyết Pháp cắt khoanh.png",
    name: {
      vi: "Cá Tuyết Pháp Cắt Khoanh Thượng Hạng",
      en: "French Atlantic Cod Steak Cut"
    },
    desc: {
      vi: "Khoanh cá tuyết trắng muốt như tuyết, thớ thịt béo ngọt tan mềm khi hấp xì dầu hoặc nướng sốt Miso.",
      en: "Snow-white buttery cod steaks, prized for Hong Kong soy steaming or Miso glaze."
    },
    cuts: {
      vi: ["Cắt khoanh dày 2.5cm", "Hút chân không từng khoanh"],
      en: ["2.5cm Steak Cuts", "Individually Vacuum-Sealed"]
    }
  },
  {
    id: "ef-sea-08",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Pháp (Đại Tây Dương)",
    lot: "LOT-FR302",
    price: 980000,
    oldPrice: null,
    stock: 10.0,
    isPromo: false,
    image: "image/Cá tuyết Pháp phi lê.png",
    name: {
      vi: "Cá Tuyết Pháp Phi Lê Sạch Xương",
      en: "French Atlantic Cod Boneless Fillet"
    },
    desc: {
      vi: "Phần phi lê lưng cá tuyết Pháp đã lóc sạch xương, tiện lợi áp chảo bơ chanh cho bé và gia đình.",
      en: "Skinless, pin-boned French cod loin fillet, effortless for lemon butter pan-searing."
    },
    cuts: {
      vi: ["Phi lê nguyên miếng", "Chia phần 200g/khúc"],
      en: ["Whole Fillet", "200g Portions"]
    }
  },
  {
    id: "ef-sea-09",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Hoa Kỳ (Alaska)",
    lot: "LOT-US711",
    price: 1120000,
    oldPrice: 1250000,
    stock: 9.5,
    isPromo: true,
    image: "image/Cá tuyết than Mỹ phi lê.png",
    name: {
      vi: "Cá Tuyết Than Mỹ (Alaska Black Cod Fillet)",
      en: "Alaskan Black Cod (Sablefish) Fillet"
    },
    desc: {
      vi: "Mệnh danh là 'Wagyu của đại dương' với hàm lượng Omega-3 vượt trội và độ béo ngậy khó cưỡng.",
      en: "Known as the 'Wagyu of the Sea' for its extraordinarily high Omega-3 and velvety richness."
    },
    cuts: {
      vi: ["Phi lê nguyên miếng", "Cắt khúc áp chảo"],
      en: ["Whole Fillet", "Pan-Sear Portions"]
    }
  },
  {
    id: "ef-sea-10",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 1kg",
    origin: "Nhật Bản / Canada",
    lot: "LOT-JP410",
    price: 750000,
    oldPrice: 820000,
    stock: 16,
    isPromo: true,
    image: "image/Tôm ngọt AmaEbi 1kg.png",
    name: {
      vi: "Tôm Ngọt Nhật Bản AmaEbi Sashimi (Hộp 1kg)",
      en: "Japanese Sweet Shrimp AmaEbi (1kg Box)"
    },
    desc: {
      vi: "Tôm ngọt AmaEbi cấp đông sâu trên tàu ngay khi đánh bắt, thịt trong veo ngọt lịm dùng ăn sống Sashimi.",
      en: "Boat-frozen sweet shrimp with translucent, intensely sweet flesh for Sashimi."
    },
    cuts: {
      vi: ["Nguyên hộp 1kg chuẩn Sashimi"],
      en: ["Original 1kg Sashimi Box"]
    }
  },
  {
    id: "ef-sea-11",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 2kg",
    origin: "Argentina",
    lot: "LOT-AR502",
    price: 690000,
    oldPrice: null,
    stock: 14,
    isPromo: false,
    image: "image/Tôm đỏ Argentina 2kg.png",
    name: {
      vi: "Tôm Đỏ Hoang Dã Argentina Size L1 (Hộp 2kg)",
      en: "Wild Argentinian Red Shrimp Size L1 (2kg Box)"
    },
    desc: {
      vi: "Tôm đỏ đánh bắt tự nhiên vùng biển sâu Nam Mỹ, vỏ đỏ au đẹp mắt, thịt chắc ngọt như tôm hùm.",
      en: "Wild-caught deep-water red shrimp with lobster-like sweetness and vibrant red shell."
    },
    cuts: {
      vi: ["Nguyên hộp 2kg"],
      en: ["Original 2kg Box"]
    }
  },
  {
    id: "ef-sea-12",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Gói 200g",
    origin: "Na Uy / Nhật Bản",
    lot: "LOT-NO418",
    price: 185000,
    oldPrice: null,
    stock: 22,
    isPromo: false,
    image: "image/Cá trích Nauy 200g.png",
    name: {
      vi: "Cá Trích Ngâm Giấm Na Uy Chuẩn Sashimi (200g)",
      en: "Norwegian Pickled Herring Shime Saba (200g)"
    },
    desc: {
      vi: "Cá trích phi lê ngâm giấm gạo thanh dịu khử hoàn toàn vị tanh, sẵn sàng thái lát thưởng thức ngay.",
      en: "Mildly rice-vinegar cured herring fillet, ready to slice and serve immediately."
    },
    cuts: {
      vi: ["Nguyên gói hút chân không 200g"],
      en: ["Original 200g Vacuum Pack"]
    }
  },
  {
    id: "ef-sea-13",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Túi 6 thanh",
    origin: "Nhật Bản",
    lot: "LOT-JP422",
    price: 490000,
    oldPrice: 540000,
    stock: 18,
    isPromo: true,
    image: "image/Cá trích ép trứng túi 6 thanh.png",
    name: {
      vi: "Cá Trích Ép Trứng Nhật Bản (Túi 6 Thanh)",
      en: "Japanese Herring with Capelin Roe (6-Bar Pack)"
    },
    desc: {
      vi: "Sự kết hợp hoàn hảo giữa cá trích ngâm giấm béo bùi và lớp trứng cá chuồn giòn tan vui miệng.",
      en: "Savory cured herring layered with crunchy capelin roe — a Japanese banquet favorite."
    },
    cuts: {
      vi: ["Nguyên túi 6 thanh (Đủ vị Vàng/Đỏ/Xanh)"],
      en: ["Original 6-Bar Assorted Pack"]
    }
  },
  {
    id: "ef-sea-14",
    category: "seafood",
    sellMode: "tray",
    packLabel: "Khay 8 con",
    origin: "Nhật Bản",
    lot: "LOT-JP430",
    price: 165000,
    oldPrice: null,
    stock: 25,
    isPromo: false,
    image: "image/Cá trứng Nhật khay 8 con.png",
    name: {
      vi: "Cá Trứng Nhật Bản Shishamo (Khay 8 Con)",
      en: "Japanese Capelin Shishamo (8-Fish Tray)"
    },
    desc: {
      vi: "Cá trứng bụng căng đầy trứng béo bùi, nướng muối ớt hoặc chiên giòn chấm sốt Mayonnaise cực ngon.",
      en: "Roe-filled Japanese capelin, delicious grilled with sea salt or crispy fried."
    },
    cuts: {
      vi: ["Nguyên khay 8 con"],
      en: ["Original 8-Fish Tray"]
    }
  },
  {
    id: "ef-sea-15",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Nhật Bản",
    lot: "LOT-JP435",
    price: 390000,
    oldPrice: null,
    stock: 15.0,
    isPromo: false,
    image: "image/Cá hương Ayu (Cá đắng) có trứng.png",
    name: {
      vi: "Cá Hương Ayu Nhật Bản Có Trứng",
      en: "Japanese Sweetfish Ayu with Roe"
    },
    desc: {
      vi: "Đặc sản cá suối Nhật Bản nổi tiếng với hương thơm thanh khiết như dưa lưới khi nướng muối trên than hoa.",
      en: "Prized Japanese river sweetfish known for its delicate melon-like aroma when salt-grilled."
    },
    cuts: {
      vi: ["Nguyên con hút chân không"],
      en: ["Whole Vacuum-Sealed Fish"]
    }
  },
  {
    id: "ef-sea-16",
    category: "seafood",
    sellMode: "weight",
    packLabel: "",
    origin: "Nhật Bản",
    lot: "LOT-JP441",
    price: 340000,
    oldPrice: null,
    stock: 12.0,
    isPromo: false,
    image: "image/Mang cá Hamachi Nhật.png",
    name: {
      vi: "Mang Cá Hamachi Nhật Bản (Hamachi Kama)",
      en: "Japanese Yellowtail Collar (Hamachi Kama)"
    },
    desc: {
      vi: "Phần thịt mang cá Hamachi béo mềm mọng nước nhất con cá, tuyệt hảo khi nướng muối hoặc sốt Teriyaki.",
      en: "The juiciest, richest cut of Japanese yellowtail, ideal for salt-grilling or Teriyaki."
    },
    cuts: {
      vi: ["Nguyên miếng hút chân không"],
      en: ["Whole Vacuum-Sealed Collar"]
    }
  },
  {
    id: "ef-sea-17",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 500g",
    origin: "Nhật Bản",
    lot: "LOT-JP450",
    price: 295000,
    oldPrice: 330000,
    stock: 17,
    isPromo: true,
    image: "image/Bạch tuộc trộn mù tạt 500g.png",
    name: {
      vi: "Bạch Tuộc Trộn Mù Tạt Nhật Bản Tako Wasabi (500g)",
      en: "Japanese Octopus with Wasabi Tako Wasabi (500g)"
    },
    desc: {
      vi: "Bạch tuộc giòn sần sật hòa quyện cùng thân cải Wasabi cay nồng kích thích vị giác.",
      en: "Crisp chopped octopus marinated in pungent Japanese Wasabi stems."
    },
    cuts: {
      vi: ["Nguyên hộp 500g ăn liền"],
      en: ["Original 500g Ready-to-Eat Tub"]
    }
  },
  {
    id: "ef-sea-18",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Hộp 500g",
    origin: "Nhật Bản",
    lot: "LOT-JP452",
    price: 285000,
    oldPrice: null,
    stock: 14,
    isPromo: false,
    image: "image/Ốc xoắn trộn mù tạt 500g.png",
    name: {
      vi: "Ốc Xoắn Trộn Mù Tạt Nhật Bản Tsubugai Wasabi (500g)",
      en: "Japanese Whelk with Wasabi (500g)"
    },
    desc: {
      vi: "Thịt ốc biển giòn ngọt ướp sốt mù tạt xanh Nhật Bản chuẩn vị Izakaya.",
      en: "Crunchy sea whelk tossed in authentic Izakaya-style Japanese green Wasabi sauce."
    },
    cuts: {
      vi: ["Nguyên hộp 500g ăn liền"],
      en: ["Original 500g Ready-to-Eat Tub"]
    }
  },
  {
    id: "ef-sea-19",
    category: "seafood",
    sellMode: "fixed",
    packLabel: "Gói 500g",
    origin: "Việt Nam (Cà Mau)",
    lot: "LOT-VN105",
    price: 215000,
    oldPrice: null,
    stock: 24,
    isPromo: false,
    image: "image/Nõn tôm thẻ Cà Mau.png",
    name: {
      vi: "Nõn Tôm Thẻ Tươi Cà Mau Bóc Sẵn (500g)",
      en: "Fresh Peeled Ca Mau Whiteleg Shrimp (500g)"
    },
    desc: {
      vi: "Tôm thẻ sinh thái Cà Mau bóc vỏ rút chỉ lưng sạch sẽ, thịt giòn ngọt tiện lợi chế biến ngay.",
      en: "Eco-farmed Ca Mau shrimp, peeled and deveined for instant stir-fries, soup, or hotpot."
    },
    cuts: {
      vi: ["Gói hút chân không 500g"],
      en: ["500g Vacuum Pack"]
    }
  },
  {
    id: "ef-rtc-01",
    category: "ready-to-cook",
    sellMode: "fixed",
    packLabel: "Gói 200g",
    origin: "Nhật Bản",
    lot: "LOT-JP460",
    price: 265000,
    oldPrice: 295000,
    stock: 20,
    isPromo: true,
    image: "image/Lươn nướng 200g.png",
    name: {
      vi: "Lươn Nhật Nướng Sốt Kabayaki (Unagi 200g)",
      en: "Japanese Grilled Eel Unagi Kabayaki (200g)"
    },
    desc: {
      vi: "Lươn biển nướng than hoa đẫm sốt Kabayaki ngọt mặn hài hòa, chỉ cần hâm nóng 3 phút ăn cùng cơm trắng.",
      en: "Charcoal-grilled eel glazed in rich Kabayaki sauce — ready in 3 minutes over steamed rice."
    },
    cuts: {
      vi: ["Nguyên gói hút chân không 200g"],
      en: ["Original 200g Vacuum Pack"]
    }
  },
  {
    id: "ef-beef-01",
    category: "beef",
    sellMode: "weight",
    packLabel: "",
    origin: "Nhật Bản (Kagoshima)",
    lot: "LOT-JP881",
    price: 2850000,
    oldPrice: 3200000,
    stock: 14.5,
    isPromo: true,
    image: "",
    name: {
      vi: "Thăn Ngoại Bò Wagyu Nhật A5 Kagoshima",
      en: "Japanese A5 Kagoshima Wagyu Striploin"
    },
    desc: {
      vi: "Vân mỡ cẩm thạch BMS 10-12 tan chảy ngay đầu lưỡi, lý tưởng áp chảo Steak hoặc nướng Yakiniku.",
      en: "BMS 10-12 melt-in-your-mouth marbling, ideal for pan-seared Steak or Yakiniku."
    },
    cuts: {
      vi: ["Cắt Steak dày 2.5cm", "Cắt lát nướng Yakiniku (4mm)", "Thái mỏng nhúng lẩu Shabu (2mm)", "Để nguyên khối hút chân không"],
      en: ["Steak Cut 2.5cm", "Yakiniku Slice (4mm)", "Shabu-Shabu Thin Slice (2mm)", "Whole Vacuum-Sealed Block"]
    }
  },
  {
    id: "ef-veg-01",
    category: "vegetarian",
    sellMode: "fixed",
    packLabel: "Hộp 500g",
    origin: "Đà Lạt / Organic Farm",
    lot: "LOT-VG104",
    price: 245000,
    oldPrice: null,
    stock: 25,
    isPromo: false,
    image: "",
    name: {
      vi: "Set Nấm Hầu Thủ & Nấm Đùi Gà Hữu Cơ Tuyển Chọn",
      en: "Organic Lion's Mane & King Oyster Mushroom Box (500g)"
    },
    desc: {
      vi: "Nấm hữu cơ thu hoạch trong ngày tại trang trại lạnh Đà Lạt, giòn ngọt tự nhiên cho món chay áp chảo hoặc lẩu nấm.",
      en: "Daily harvested organic highland mushrooms, crisp and umami-rich for vegan steaks or hotpot."
    },
    cuts: {
      vi: ["Đóng hộp nguyên tai nấm tươi", "Sơ chế rửa sạch & cắt lát sẵn"],
      en: ["Whole Fresh Mushrooms in Box", "Pre-Cleaned & Sliced"]
    }
  }
];
/* === DEFAULT_PRODUCTS_END === */

const CATEGORY_LABELS = {
  all: { vi: "Tất cả sản phẩm", en: "All Products" },
  seafood: { vi: "Seafood", en: "Seafood" },
  beef: { vi: "Thịt Bò", en: "Premium Beef" },
  vegetarian: { vi: "Thực phẩm chay", en: "Vegetarian" },
  "ready-to-cook": { vi: "Ready to cook", en: "Ready to Cook" },
  promotions: { vi: "Khuyến mãi", en: "Promotions" }
};

const ORDER_STATUS_META = {
  new: { label: "Mới tiếp nhận", badgeClass: "new" },
  preparing: { label: "Đang sơ chế", badgeClass: "preparing" },
  delivering: { label: "Đang giao lạnh", badgeClass: "delivering" },
  completed: { label: "Hoàn thành", badgeClass: "completed" },
  cancelled: { label: "Đã hủy", badgeClass: "cancelled" }
};

const I18N = {
  vi: {
    nav_home: "Trang chủ",
    nav_products: "Sản phẩm",
    nav_categories: "Danh mục",
    nav_promotions: "Khuyến mãi",
    nav_quality: "Chất lượng",
    breadcrumb_shop: "Cửa hàng Emily Food",
    cat_all: "Tất cả sản phẩm",
    search_placeholder: "Tìm Wagyu, Cá hồi, Thực phẩm chay...",
    cart_btn: "Giỏ hàng",
    hero_kicker: "CHUẨN MỰC BOUTIQUE NHẬP KHẨU CHÍNH NGẠCH",
    hero_title: "Tinh Hoa Thịt Bò Thượng Hạng & Hải Sản Đại Dương Tươi Ngon",
    hero_desc: "Tuyển chọn khắt khe từng thớ vân mỡ Wagyu Nhật Bản, Bò Mỹ USDA Prime, Cá hồi Na Uy chuẩn Sashimi cùng thực phẩm chay & set Ready to cook tiện lợi — giao lạnh hỏa tốc trong 2 giờ.",
    hero_cta_shop: "Khám phá thực đơn hôm nay",
    hero_cta_sale: "Ưu đãi đặc biệt trong tuần",
    hero_feat1_t: "100% Nhập Khẩu Chính Ngạch",
    hero_feat1_d: "Đầy đủ C/O, kiểm dịch & truy xuất mã lô (LOT)",
    hero_feat2_t: "Cắt Steak & Phi Lê Sashimi Miễn Phí",
    hero_feat2_d: "Tùy chọn độ dày lát cắt & hút chân không từng khay",
    hero_feat3_t: "Giao Hỏa Tốc Túi Giữ Nhiệt 2H",
    hero_feat3_d: "Kèm đá gel chuyên dụng giữ chuẩn 0°C – 4°C",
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
    quality_kicker: "CAM KẾT CHẤT LƯỢNG EMILY FOOD",
    quality_title: "Tiêu Chuẩn Tuyển Chọn & Bảo Quản Khắt Khe",
    pillar1_t: "Nguồn Gốc Nhập Khẩu Minh Bạch",
    pillar1_d: "Đầy đủ chứng nhận xuất xứ (C/O), kiểm dịch thú y và VSATTP cho từng lô Bò Wagyu Nhật, Bò Úc và Cá hồi Na Uy.",
    pillar2_t: "Chuỗi Lạnh Chuẩn Mực 0°C – 4°C",
    pillar2_d: "Bảo quản mát Chilled giữ trọn vị ngọt tự nhiên và cấu trúc vân mỡ; giao hàng kèm túi giữ nhiệt & đá gel chuyên dụng.",
    pillar3_t: "Sơ Chế Nghệ Nhân Theo Yêu Cầu",
    pillar3_d: "Cắt dày Steak 2.5cm, thái lát mỏng lẩu/nướng hoặc phi lê Sashimi rút xương miễn phí ngay trước khi giao.",
    footer_about: "Chuyên cung cấp thịt bò Wagyu Nhật Bản, Bò Mỹ USDA Prime, Cá hồi Na Uy tươi chuẩn Sashimi, thực phẩm chay cao cấp và set Ready to cook phục vụ bữa ăn gia đình.",
    footer_store_heading: "Thông Tin Cửa Hàng",
    footer_policy_heading: "Dịch Vụ Khách Hàng",
    footer_pol1: "• Sơ chế cắt Steak, thái lẩu, phi lê Sashimi miễn phí",
    footer_pol2: "• Giao hỏa tốc 2H nội thành kèm túi giữ nhiệt & đá gel",
    footer_pol3: "• Đổi trả 100% nếu sản phẩm không đạt chuẩn tươi ngon",
    footer_pol4: "• Hỗ trợ thanh toán COD & chuyển khoản VietQR",
    modal_weight_label: "1. Chọn quy cách trọng lượng:",
    modal_cut_label: "Yêu cầu sơ chế (Miễn phí):",
    modal_note_placeholder: "Ghi chú thêm (VD: Hút chân không từng khay...)",
    btn_add_cart: "Thêm vào giỏ hàng",
    drawer_cart_title: "Giỏ Hàng & Thanh Toán",
    order_ok_title: "✓ Đặt hàng thành công!",
    order_continue: "Tiếp tục mua sắm",
    checkout_heading: "Thông Tin Giao Nhận Chuẩn Lạnh",
    deliv_express: "⚡ Giao hỏa tốc 2H",
    deliv_pickup: "🏪 Nhận tại cửa hàng",
    pickup_hours_label: "Giờ nhận hàng:",
    chk_name: "Họ và tên người nhận *",
    chk_phone: "Số điện thoại liên hệ *",
    chk_address: "Địa chỉ giao hàng (Số nhà, Phường/Quận) *",
    chk_note: "Ghi chú đơn hàng (VD: Giao trước 17h, kèm sốt tiêu đen...)",
    pay_label: "Phương thức thanh toán:",
    pay_cod: "Thanh toán khi nhận hàng (COD)",
    pay_qr: "Chuyển khoản nhanh VietQR",
    cold_pack_label: "Đóng gói túi giữ nhiệt & đá gel:",
    free_label: "Miễn phí",
    total_label: "Tổng thanh toán:",
    btn_confirm_order: "Xác nhận đặt hàng",
    add_quick: "Thêm nhanh",
    customize_btn: "Tùy chọn",
    out_of_stock: "Hết hàng",
    in_stock: "Còn hàng",
    low_stock: "Sắp hết",
    cart_empty: "Giỏ hàng của bạn đang trống."
  },
  en: {
    nav_home: "Home",
    nav_products: "Products",
    nav_categories: "Categories",
    nav_promotions: "Promotions",
    nav_quality: "Quality",
    breadcrumb_shop: "Emily Food Boutique",
    cat_all: "All Products",
    search_placeholder: "Search Wagyu, Salmon, Vegetarian...",
    cart_btn: "Cart",
    hero_kicker: "OFFICIAL BOUTIQUE IMPORT STANDARDS",
    hero_title: "Prime Imported Beef & Ocean-Fresh Sashimi Seafood",
    hero_desc: "Hand-selected Japanese A5 Wagyu, USDA Prime Beef, air-flown Norwegian Salmon, organic vegetarian selections, and chef-crafted Ready to Cook meal kits — delivered chilled within 2 hours.",
    hero_cta_shop: "Explore Today's Menu",
    hero_cta_sale: "Weekly Special Offers",
    hero_feat1_t: "100% Official Imports",
    hero_feat1_d: "Full Certificate of Origin (C/O) & batch LOT traceability",
    hero_feat2_t: "Complimentary Steak & Sashimi Prep",
    hero_feat2_d: "Custom thickness slicing & individual vacuum sealing",
    hero_feat3_t: "2-Hour Chilled Express Delivery",
    hero_feat3_d: "Insulated thermal bags with gel ice packs (0°C – 4°C)",
    mobile_filter_btn: "Categories & Product Filters",
    sidebar_cart_title: "Your Shopping Cart",
    cart_subtotal: "Subtotal:",
    sidebar_checkout_btn: "View Cart & Checkout",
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
    btn_view_all: "View All Products",
    quality_kicker: "EMILY FOOD QUALITY COMMITMENT",
    quality_title: "Strict Selection & Cold-Chain Standards",
    pillar1_t: "Transparent Import Provenance",
    pillar1_d: "Full C/O certification, veterinary quarantine, and food safety documentation for every LOT.",
    pillar2_t: "Strict 0°C – 4°C Cold Chain",
    pillar2_d: "Chilled storage preserves natural sweetness and marbling; delivered in insulated bags with gel ice.",
    pillar3_t: "Complimentary Artisan Butcher Prep",
    pillar3_d: "Custom 2.5cm Steak cuts, hotpot rolls, or pin-boned Sashimi fillets prepared fresh before dispatch.",
    footer_about: "Specializing in Japanese A5 Wagyu, USDA Prime Beef, Sashimi-grade Norwegian Salmon, gourmet vegetarian foods, and Ready to Cook meal kits.",
    footer_store_heading: "Store Information",
    footer_policy_heading: "Customer Care",
    footer_pol1: "• Free Steak slicing, hotpot rolls & Sashimi filleting",
    footer_pol2: "• 2-hour express local delivery with thermal bag & ice gel",
    footer_pol3: "• 100% replacement guarantee if freshness falls short",
    footer_pol4: "• Supports Cash on Delivery (COD) & VietQR transfer",
    modal_weight_label: "1. Select Weight Option:",
    modal_cut_label: "Complimentary Prep Style:",
    modal_note_placeholder: "Extra notes (e.g., vacuum pack individually...)",
    btn_add_cart: "Add to Cart",
    drawer_cart_title: "Cart & Checkout",
    order_ok_title: "✓ Order Placed Successfully!",
    order_continue: "Continue Shopping",
    checkout_heading: "Chilled Delivery Information",
    deliv_express: "⚡ 2H Express Delivery",
    deliv_pickup: "🏪 Store Pickup",
    pickup_hours_label: "Pickup hours:",
    chk_name: "Recipient Full Name *",
    chk_phone: "Contact Phone Number *",
    chk_address: "Delivery Address (Street, Ward/District) *",
    chk_note: "Order notes (e.g., deliver before 5 PM...)",
    pay_label: "Payment Method:",
    pay_cod: "Cash on Delivery (COD)",
    pay_qr: "Instant VietQR Bank Transfer",
    cold_pack_label: "Thermal bag & ice gel packaging:",
    free_label: "Free",
    total_label: "Grand Total:",
    btn_confirm_order: "Confirm Order",
    add_quick: "Quick Add",
    customize_btn: "Options",
    out_of_stock: "Out of Stock",
    in_stock: "In Stock",
    low_stock: "Low Stock",
    cart_empty: "Your cart is currently empty."
  }
};

/* ==========================================================================
   2. TRẠNG THÁI ỨNG DỤNG (STATE) & LOCALSTORAGE
   ========================================================================== */
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

let storeConfig = loadStorage("emily_food_store", DEFAULT_STORE);
let products = loadStorage("emily_food_products", DEFAULT_PRODUCTS);
let cart = loadStorage("emily_food_cart", []);
let orders = loadStorage("emily_food_orders", []);

let currentLang = "vi";
let activeCategory = "all";
let maxPriceFilter = 5000000;
let searchKeyword = "";
let sortOrder = "default";
let deliveryMode = "express";

let activeModalProductId = null;
let modalSelectedWeight = 0.5;
let modalQty = 1;
let activeRestockProductId = null;
let mgrOrderStatusFilter = "all";
let currentSlipText = "";
let newProdImageData = "";

/* ==========================================================================
   3. TIỆN ÍCH ĐỊNH DẠNG & HIỂN THỊ HÌNH ẢNH SẢN PHẨM
   ========================================================================== */
function formatVND(amount) {
  return Number(amount || 0).toLocaleString("vi-VN") + " ₫";
}

function getProductUnitText(prod, lang = currentLang) {
  if (prod.sellMode === "tray") {
    return prod.packLabel ? `/ ${prod.packLabel}` : (lang === "vi" ? "/ khay" : "/ tray");
  }
  if (prod.sellMode === "fixed") {
    return prod.packLabel ? `/ ${prod.packLabel}` : (lang === "vi" ? "/ gói" : "/ pack");
  }
  return "/ kg";
}

function getStockUnitText(prod, lang = currentLang) {
  if (prod.sellMode === "tray") return lang === "vi" ? "khay" : "trays";
  if (prod.sellMode === "fixed") return lang === "vi" ? "gói" : "packs";
  return "KG";
}

function getProductThemeClass(category) {
  if (category === "seafood") return "sea-theme";
  if (category === "vegetarian") return "veg-theme";
  if (category === "ready-to-cook") return "rtc-theme";
  return "";
}

function getCategoryArtworkSVG(category, large = false) {
  const size = large ? 120 : 88;
  if (category === "seafood") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="54" rx="34" ry="20" fill="#E06D53" opacity="0.22"/>
        <path d="M18 54C28 36 58 34 78 52C58 70 28 68 18 54Z" fill="#E87A5D" stroke="#1B3B48" stroke-width="2.5"/>
        <path d="M76 52L90 40V64L76 52Z" fill="#1B3B48"/>
        <path d="M32 45C36 51 36 57 32 62M44 43C48 50 48 58 44 64M56 44C60 50 60 57 56 62" stroke="#FFF4EE" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="28" cy="51" r="2.2" fill="#1B3B48"/>
      </svg>`;
  }
  if (category === "vegetarian") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="52" r="32" fill="#22C55E" opacity="0.16"/>
        <path d="M50 74C50 52 66 34 80 30C78 50 66 66 50 74Z" fill="#166534"/>
        <path d="M50 74C50 56 34 42 22 40C24 56 36 68 50 74Z" fill="#22C55E"/>
        <path d="M50 78V46" stroke="#14532D" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`;
  }
  if (category === "ready-to-cook") {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none">
        <rect x="20" y="38" width="60" height="34" rx="10" fill="#B8860B" opacity="0.2" stroke="#7A1C1C" stroke-width="2.5"/>
        <path d="M32 34C32 26 42 24 44 18M50 34C50 26 60 24 62 18" stroke="#B8860B" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="42" cy="55" r="8" fill="#7A1C1C"/>
        <circle cx="60" cy="55" r="7" fill="#166534"/>
      </svg>`;
  }
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none">
      <path d="M22 56C20 38 40 26 64 30C80 33 84 48 76 62C68 74 44 76 30 68C24 64 23 60 22 56Z" fill="#8B2626" stroke="#4A0E0E" stroke-width="2.5"/>
      <path d="M32 46C42 42 54 44 66 40M30 56C44 52 58 56 70 50M38 64C48 61 58 63 64 60" stroke="#F9ECEC" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
      <circle cx="58" cy="46" r="5" fill="#F9ECEC" opacity="0.9"/>
    </svg>`;
}

function renderProductVisualHTML(prod, large = false) {
  if (prod.image && prod.image.trim() !== "") {
    const cls = large ? "modal-real-img" : "product-real-img";
    return `<img src="${prod.image}" alt="${prod.name[currentLang] || prod.name.vi}" class="${cls}" loading="lazy" />`;
  }
  return getCategoryArtworkSVG(prod.category, large);
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

/* ==========================================================================
   4. ĐỒNG BỘ THÔNG TIN CỬA HÀNG & ĐA NGÔN NGỮ (VI / EN)
   ========================================================================== */
function syncStoreConfigUI() {
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("header-store-name", storeConfig.name);
  setText("footer-store-name", storeConfig.name);
  setText("footer-copy-name", storeConfig.name);
  setText("mgr-topbar-store-name", storeConfig.name);
  setText("pickup-single-name", storeConfig.name);
  setText("footer-store-address", storeConfig.address);
  setText("pickup-single-address", storeConfig.address);
  setText("top-hotline-number", storeConfig.hotline);
  setText("footer-store-hotline", storeConfig.hotline);
  setText("top-hours-text", storeConfig.hours.split("(")[0].trim());
  setText("footer-store-hours", storeConfig.hours);
  setText("pickup-single-hours", storeConfig.hours);

  const hotlineAnchor = document.getElementById("top-hotline-anchor");
  if (hotlineAnchor) {
    hotlineAnchor.href = "tel:" + storeConfig.hotline.replace(/\s+/g, "");
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.getElementById("lang-btn-vi")?.classList.toggle("active", lang === "vi");
  document.getElementById("lang-btn-en")?.classList.toggle("active", lang === "en");

  const dict = I18N[lang];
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

/* ==========================================================================
   5. HIỂN THỊ DANH MỤC & LƯỚI SẢN PHẨM
   ========================================================================== */
function renderCategories() {
  const listEl = document.getElementById("sidebar-category-list");
  if (!listEl) return;

  const categories = ["all", "seafood", "beef", "vegetarian", "ready-to-cook"];
  listEl.innerHTML = categories.map(cat => {
    const count = cat === "all"
      ? products.length
      : products.filter(p => p.category === cat).length;
    const label = CATEGORY_LABELS[cat][currentLang];
    const isActive = activeCategory === cat;

    return `
      <li>
        <button type="button" class="cat-filter-btn ${isActive ? "active" : ""}" data-action="select-category" data-category="${cat}">
          <span>${label}</span>
          <span class="cat-count">${count}</span>
        </button>
      </li>
    `;
  }).join("");
}

function getFilteredProducts() {
  let list = products.filter(p => {
    if (activeCategory === "promotions" && !p.isPromo) return false;
    if (activeCategory !== "all" && activeCategory !== "promotions" && p.category !== activeCategory) {
      return false;
    }
    if (p.price > maxPriceFilter) return false;
    if (searchKeyword) {
      const kw = searchKeyword.toLowerCase();
      const matchVi = p.name.vi.toLowerCase().includes(kw);
      const matchEn = p.name.en.toLowerCase().includes(kw);
      const matchOrigin = p.origin.toLowerCase().includes(kw);
      const matchLot = p.lot.toLowerCase().includes(kw);
      if (!matchVi && !matchEn && !matchOrigin && !matchLot) return false;
    }
    return true;
  });

  if (sortOrder === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const gridEl = document.getElementById("product-grid");
  const emptyEl = document.getElementById("empty-products-box");
  const countLabel = document.getElementById("results-count-label");
  const chipsEl = document.getElementById("active-filter-chips");
  if (!gridEl) return;

  const filtered = getFilteredProducts();
  const dict = I18N[currentLang];

  if (countLabel) {
    countLabel.textContent = currentLang === "vi"
      ? `Hiển thị ${filtered.length} trên ${products.length} sản phẩm`
      : `Showing ${filtered.length} of ${products.length} products`;
  }

  const chips = [];
  if (activeCategory !== "all") {
    chips.push(`${CATEGORY_LABELS[activeCategory]?.[currentLang] || activeCategory}`);
  }
  if (maxPriceFilter < 5000000) {
    chips.push(`≤ ${formatVND(maxPriceFilter)}`);
  }
  if (searchKeyword) {
    chips.push(`"${searchKeyword}"`);
  }

  if (chipsEl) {
    if (chips.length > 0) {
      chipsEl.classList.remove("hidden");
      chipsEl.innerHTML = chips.map(c => `<span class="filter-chip">${c}</span>`).join("");
    } else {
      chipsEl.classList.add("hidden");
      chipsEl.innerHTML = "";
    }
  }

  if (filtered.length === 0) {
    gridEl.innerHTML = "";
    emptyEl?.classList.remove("hidden");
    return;
  }
  emptyEl?.classList.add("hidden");

  gridEl.innerHTML = filtered.map(prod => {
    const outOfStock = prod.stock <= 0;
    const isLow = prod.stock > 0 && prod.stock <= 3;
    const stockUnit = getStockUnitText(prod, currentLang);
    const unitText = getProductUnitText(prod, currentLang);
    const themeClass = getProductThemeClass(prod.category);
    const catLabel = CATEGORY_LABELS[prod.category]?.[currentLang] || prod.category;
    const catColorClass = prod.category === "seafood" ? "sea" : (prod.category === "vegetarian" ? "veg" : (prod.category === "ready-to-cook" ? "rtc" : ""));

    const stockText = outOfStock
      ? dict.out_of_stock
      : `${isLow ? dict.low_stock : dict.in_stock}: ${prod.stock} ${stockUnit}`;

    return `
      <article class="product-card">
        <div>
          <div class="product-visual-box ${themeClass}" data-action="open-product-modal" data-id="${prod.id}">
            ${renderProductVisualHTML(prod, false)}
            <div class="product-badges-top">
              <span class="badge-origin">${prod.origin}</span>
              ${prod.isPromo ? `<span class="badge-sale">SALE</span>` : ""}
            </div>
            <div class="badge-stock-bottom">
              <span class="lot-pill">${prod.lot}</span>
              <span class="stock-pill ${outOfStock ? "out" : (isLow ? "low" : "")}">${stockText}</span>
            </div>
          </div>

          <div class="product-body">
            <div>
              <div class="product-cat-label ${catColorClass}">${catLabel}</div>
              <h3 class="product-title" data-action="open-product-modal" data-id="${prod.id}">
                ${prod.name[currentLang]}
              </h3>
              <p class="product-excerpt">${prod.desc[currentLang]}</p>
            </div>

            <div>
              <div class="product-price-row">
                <span class="price-current ${prod.category === "seafood" ? "sea" : ""}">${formatVND(prod.price)}</span>
                <span class="price-unit">${unitText}</span>
                ${prod.oldPrice ? `<span class="price-old">${formatVND(prod.oldPrice)}</span>` : ""}
              </div>

              <div class="product-card-actions" style="margin-top:12px;">
                <button type="button" class="btn-card-add ${prod.category === "seafood" ? "sea" : ""}" data-action="quick-add-cart" data-id="${prod.id}" ${outOfStock ? "disabled" : ""}>
                  + ${dict.add_quick}
                </button>
                <button type="button" class="btn-card-custom" data-action="open-product-modal" data-id="${prod.id}" ${outOfStock ? "disabled" : ""}>
                  ${dict.customize_btn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   6. MODAL CHI TIẾT & TÙY CHỌN SƠ CHẾ
   ========================================================================== */
function openProductModal(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  activeModalProductId = productId;
  modalSelectedWeight = prod.sellMode === "weight" ? 0.5 : 1;
  modalQty = 1;

  const visualPane = document.getElementById("modal-visual-pane");
  if (visualPane) {
    visualPane.className = `product-modal-visual ${getProductThemeClass(prod.category)}`;
  }
  document.getElementById("modal-product-artwork").innerHTML = renderProductVisualHTML(prod, true);
  document.getElementById("modal-lot-badge").textContent = prod.lot;

  const stockUnit = getStockUnitText(prod, currentLang);
  const stockBadge = document.getElementById("modal-stock-badge");
  stockBadge.textContent = prod.stock > 0 ? `Tồn kho: ${prod.stock} ${stockUnit}` : "Hết hàng";
  stockBadge.className = `stock-pill ${prod.stock <= 0 ? "out" : (prod.stock <= 3 ? "low" : "")}`;

  document.getElementById("modal-origin-tag").textContent = `${CATEGORY_LABELS[prod.category]?.[currentLang] || prod.category} • ${prod.origin}`;
  document.getElementById("modal-product-title").textContent = prod.name[currentLang];
  document.getElementById("modal-unit-price").textContent = `${formatVND(prod.price)} ${getProductUnitText(prod, currentLang)}`;

  const oldPriceEl = document.getElementById("modal-old-price");
  if (prod.oldPrice) {
    oldPriceEl.textContent = formatVND(prod.oldPrice);
    oldPriceEl.classList.remove("hidden");
  } else {
    oldPriceEl.classList.add("hidden");
  }

  document.getElementById("modal-product-desc").textContent = prod.desc[currentLang];

  const weightSection = document.getElementById("modal-weight-section");
  const fixedPackBox = document.getElementById("modal-fixed-pack-box");

  if (prod.sellMode === "weight") {
    weightSection.classList.remove("hidden");
    fixedPackBox.classList.add("hidden");
    document.getElementById("weight-price-500").textContent = formatVND(prod.price * 0.5);
    document.getElementById("weight-price-1000").textContent = formatVND(prod.price);
    document.getElementById("weight-opt-500").classList.add("active");
    document.getElementById("weight-opt-1000").classList.remove("active");
  } else {
    weightSection.classList.add("hidden");
    fixedPackBox.classList.remove("hidden");
    const modeLabel = prod.sellMode === "tray" ? "Bán theo Khay đóng sẵn" : "Khối lượng cố định / Nguyên gói";
    fixedPackBox.textContent = `📦 ${modeLabel}: ${prod.packLabel || "1 đơn vị"} — ${formatVND(prod.price)}`;
  }

  const cutSelect = document.getElementById("modal-cut-select");
  const cutsList = prod.cuts?.[currentLang] || ["Tiêu chuẩn"];
  cutSelect.innerHTML = cutsList.map(c => `<option value="${c}">${c}</option>`).join("");

  document.getElementById("modal-butcher-note").value = "";
  document.getElementById("modal-qty-display").textContent = "1";

  document.getElementById("product-modal").classList.remove("hidden");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
  activeModalProductId = null;
}

/* ==========================================================================
   7. GIỎ HÀNG & ĐẶT HÀNG
   ========================================================================== */
function saveCart() {
  localStorage.setItem("emily_food_cart", JSON.stringify(cart));
}

function addToCart(productId, weightFactor = 0.5, qty = 1, cutStyle = "", note = "") {
  const prod = products.find(p => p.id === productId);
  if (!prod || prod.stock <= 0) {
    showToast("Sản phẩm hiện đang tạm hết hàng!");
    return;
  }

  const actualWeight = prod.sellMode === "weight" ? weightFactor : 1;
  const packDesc = prod.sellMode === "weight"
    ? (actualWeight === 0.5 ? "Gói 500g" : "Khay 1 KG")
    : (prod.packLabel || (prod.sellMode === "tray" ? "1 Khay" : "1 Gói"));

  const unitPrice = prod.sellMode === "weight" ? Math.round(prod.price * actualWeight) : prod.price;
  const stockNeeded = actualWeight * qty;

  if (stockNeeded > prod.stock) {
    showToast(`Kho chỉ còn ${prod.stock} ${getStockUnitText(prod, "vi")}!`);
    return;
  }

  const key = `${productId}__${actualWeight}__${cutStyle}__${note}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    if ((existing.qty + qty) * actualWeight > prod.stock) {
      showToast(`Vượt quá số lượng tồn kho (${prod.stock} ${getStockUnitText(prod, "vi")})!`);
      return;
    }
    existing.qty += qty;
  } else {
    cart.push({
      key,
      productId: prod.id,
      lot: prod.lot,
      sellMode: prod.sellMode,
      weightFactor: actualWeight,
      packDesc,
      unitPrice,
      qty,
      cutStyle: cutStyle || (prod.cuts?.[currentLang]?.[0] || "Tiêu chuẩn"),
      note
    });
  }

  saveCart();
  renderCart();
  showToast(`✓ Đã thêm "${prod.name[currentLang]}" vào giỏ hàng`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const grandTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const headerBadge = document.getElementById("header-cart-count");
  const sidebarBadge = document.getElementById("sidebar-cart-count");
  if (headerBadge) headerBadge.textContent = totalCount;
  if (sidebarBadge) sidebarBadge.textContent = totalCount;

  const miniList = document.getElementById("sidebar-cart-list");
  const miniFooter = document.getElementById("sidebar-cart-footer");
  const miniTotal = document.getElementById("sidebar-cart-total");

  if (miniList && miniFooter) {
    if (cart.length === 0) {
      miniList.innerHTML = `<p style="font-size:12.5px;color:var(--text-light);text-align:center;padding:12px 0;">${I18N[currentLang].cart_empty}</p>`;
      miniFooter.classList.add("hidden");
    } else {
      miniFooter.classList.remove("hidden");
      if (miniTotal) miniTotal.textContent = formatVND(grandTotal);
      miniList.innerHTML = cart.map((item, idx) => {
        const prod = products.find(p => p.id === item.productId);
        const title = prod ? prod.name[currentLang] : item.productId;
        return `
          <div class="mini-cart-item">
            <div>
              <div style="font-weight:700;color:var(--text-charcoal);">${title}</div>
              <div style="font-size:11.5px;color:var(--text-muted);">${item.packDesc} × ${item.qty} • ${formatVND(item.unitPrice * item.qty)}</div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-index="${idx}" title="Xóa">✕</button>
          </div>
        `;
      }).join("");
    }
  }

  const drawerItems = document.getElementById("drawer-cart-items");
  const checkoutForm = document.getElementById("checkout-form");
  const drawerTotal = document.getElementById("drawer-grand-total");

  if (drawerItems && checkoutForm) {
    if (cart.length === 0) {
      drawerItems.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0;">${I18N[currentLang].cart_empty}</p>`;
      checkoutForm.classList.add("hidden");
    } else {
      checkoutForm.classList.remove("hidden");
      if (drawerTotal) drawerTotal.textContent = formatVND(grandTotal);
      drawerItems.innerHTML = cart.map((item, idx) => {
        const prod = products.find(p => p.id === item.productId);
        const title = prod ? prod.name[currentLang] : item.productId;
        return `
          <div class="drawer-cart-item">
            <div style="flex:1;">
              <div style="font-weight:700;font-size:14px;">${title}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${item.packDesc} | Sơ chế: <strong>${item.cutStyle}</strong>
              </div>
              ${item.note ? `<div style="font-size:11.5px;color:var(--accent-wine);margin-top:2px;">Ghi chú: ${item.note}</div>` : ""}
              <div style="font-weight:800;color:var(--accent-wine);margin-top:6px;">
                ${formatVND(item.unitPrice)} × ${item.qty} = ${formatVND(item.unitPrice * item.qty)}
              </div>
            </div>
            <button type="button" class="mini-cart-remove" data-action="remove-cart-item" data-index="${idx}">✕</button>
          </div>
        `;
      }).join("");
    }
  }
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (cart.length === 0) return;

  const customerName = document.getElementById("chk-name").value.trim();
  const customerPhone = document.getElementById("chk-phone").value.trim();
  const customerAddress = deliveryMode === "pickup"
    ? `Nhận tại cửa hàng (${storeConfig.address})`
    : document.getElementById("chk-address").value.trim();
  const note = document.getElementById("chk-note").value.trim();
  const payment = document.getElementById("chk-payment").value;

  const orderItems = cart.map(item => {
    const prod = products.find(p => p.id === item.productId);
    if (prod) {
      const deduct = item.weightFactor * item.qty;
      prod.stock = Math.max(0, Math.round((prod.stock - deduct) * 100) / 100);
    }
    return {
      productId: item.productId,
      name: prod ? prod.name.vi : item.productId,
      lot: item.lot,
      sellMode: item.sellMode,
      weightFactor: item.weightFactor,
      packDesc: item.packDesc,
      cutStyle: item.cutStyle,
      note: item.note,
      unitPrice: item.unitPrice,
      qty: item.qty
    };
  });

  const totalAmount = orderItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const orderCode = "EF-" + Math.floor(100000 + Math.random() * 900000);

  const newOrder = {
    id: orderCode,
    createdAt: new Date().toLocaleString("vi-VN"),
    customerName,
    customerPhone,
    customerAddress,
    deliveryMode,
    payment,
    note,
    status: "new",
    totalAmount,
    items: orderItems
  };

  orders.unshift(newOrder);
  localStorage.setItem("emily_food_orders", JSON.stringify(orders));
  localStorage.setItem("emily_food_products", JSON.stringify(products));

  cart = [];
  saveCart();
  renderCart();
  renderProducts();
  updateManagerBadges();

  const banner = document.getElementById("order-success-banner");
  document.getElementById("order-ok-code").textContent = `Mã đơn hàng: ${orderCode}`;
  document.getElementById("order-ok-summary").textContent =
    `Cảm ơn ${customerName}! Đơn hàng ${formatVND(totalAmount)} (${payment}) đã được chuyển đến bếp sơ chế ${storeConfig.name}.`;
  banner.classList.remove("hidden");
  document.getElementById("checkout-form").reset();
}

/* ==========================================================================
   8. CỔNG QUẢN TRỊ (#/quan-ly) — THÊM, XÓA, NHẬP KHO & LƯU FILE CODE
   ========================================================================== */
function isManagerAuthenticated() {
  return sessionStorage.getItem("emily_food_mgr_auth") === "true";
}

function checkRoute() {
  const hash = window.location.hash;
  const storefront = document.getElementById("storefront-view");
  const managerView = document.getElementById("manager-view");

  if (hash === "#/quan-ly") {
    if (!isManagerAuthenticated()) {
      document.getElementById("mgr-auth-error").classList.add("hidden");
      document.getElementById("mgr-login-password").value = "";
      document.getElementById("manager-auth-modal").classList.remove("hidden");
      return;
    }
    storefront.classList.add("hidden");
    managerView.classList.remove("hidden");
    renderManagerDashboard();
  } else {
    managerView.classList.add("hidden");
    storefront.classList.remove("hidden");
  }
}

function updateManagerBadges() {
  const lowStockCount = products.filter(p => p.stock <= 3).length;
  const newOrdersCount = orders.filter(o => o.status === "new").length;

  const lowBadge = document.getElementById("mgr-lowstock-badge");
  const newBadge = document.getElementById("mgr-neworders-badge");

  if (lowBadge) {
    lowBadge.textContent = lowStockCount;
    lowBadge.classList.toggle("hidden", lowStockCount === 0);
  }
  if (newBadge) {
    newBadge.textContent = newOrdersCount;
    newBadge.classList.toggle("hidden", newOrdersCount === 0);
  }
}

function renderManagerDashboard() {
  updateManagerBadges();
  renderManagerKPIs();
  renderManagerInventory();
  renderManagerOrders();
  fillStoreSettingsForm();
}

function renderManagerKPIs() {
  const kpiWrap = document.getElementById("mgr-kpi-cards");
  if (!kpiWrap) return;

  const lowCount = products.filter(p => p.stock <= 3).length;
  const newOrders = orders.filter(o => o.status === "new" || o.status === "preparing").length;
  const revenue = orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  kpiWrap.innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Tổng mặt hàng đang bán</div>
      <div class="kpi-value">${products.length} SP</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Cảnh báo sắp hết / hết hàng</div>
      <div class="kpi-value wine">${lowCount} SP</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Đơn chờ sơ chế / giao</div>
      <div class="kpi-value sea">${newOrders} đơn</div>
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

  const keyword = (document.getElementById("mgr-inv-search")?.value || "").trim().toLowerCase();
  const filtered = products.filter(p =>
    p.name.vi.toLowerCase().includes(keyword) ||
    p.name.en.toLowerCase().includes(keyword) ||
    p.lot.toLowerCase().includes(keyword)
  );

  tbody.innerHTML = filtered.map(prod => {
    const unitText = getProductUnitText(prod, "vi");
    const stockUnit = getStockUnitText(prod, "vi");
    const isLowStock = prod.stock <= 3;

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
          <div style="font-weight:700;font-size:12px;color:var(--accent-wine);">${CATEGORY_LABELS[prod.category]?.vi || prod.category}</div>
          <div style="font-size:12px;color:var(--text-muted);">${prod.origin}</div>
        </td>
        <td><span class="lot-pill">${prod.lot}</span></td>
        <td style="font-weight:700;">
          ${formatVND(prod.price)}
          <span style="font-size:11.5px;font-weight:500;color:var(--text-muted);">${unitText}</span>
        </td>
        <td>
          <span class="stock-pill ${prod.stock <= 0 ? "out" : (isLowStock ? "low" : "")}">
            ${prod.stock} ${stockUnit}
          </span>
        </td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-dispatch" data-action="open-restock-modal" data-id="${prod.id}">
              + Nhập kho
            </button>
            <button type="button" class="btn-dispatch danger" data-action="delete-product" data-id="${prod.id}">
              🗑️ Xóa
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  renderManagerKPIs();
}

function handleCreateNewProduct(e) {
  e.preventDefault();
  const nameVi = document.getElementById("new-prod-name-vi").value.trim();
  const nameEn = document.getElementById("new-prod-name-en").value.trim();
  const category = document.getElementById("new-prod-cat").value;
  const origin = document.getElementById("new-prod-origin").value.trim();
  const sellMode = document.getElementById("new-prod-sell-mode").value;
  const packLabel = sellMode === "weight"
    ? ""
    : (document.getElementById("new-prod-pack-label").value.trim() || (sellMode === "tray" ? "Khay 500g" : "Gói 500g"));
  const price = Number(document.getElementById("new-prod-price").value);
  const stock = Number(document.getElementById("new-prod-stock").value);
  const lot = document.getElementById("new-prod-lot").value.trim();
  const desc = document.getElementById("new-prod-desc").value.trim() || "Sản phẩm tuyển chọn chuẩn chất lượng Emily Food.";

  const imageInputUrl = document.getElementById("new-prod-image-url")?.value.trim() || "";
  const finalImage = newProdImageData || imageInputUrl;

  const defaultCuts = sellMode === "weight"
    ? { vi: ["Cắt Steak dày 2.5cm", "Thái lát lẩu/nướng", "Để nguyên khối"], en: ["Steak Cut 2.5cm", "Hotpot/BBQ Slice", "Whole Block"] }
    : { vi: [`Đóng gói tiêu chuẩn (${packLabel})`], en: [`Standard Pack (${packLabel})`] };

  const newProd = {
    id: "ef-" + Date.now(),
    category,
    sellMode,
    packLabel,
    origin,
    lot,
    price,
    oldPrice: null,
    stock,
    isPromo: false,
    image: finalImage,
    name: { vi: nameVi, en: nameEn },
    desc: { vi: desc, en: desc },
    cuts: defaultCuts
  };

  products.unshift(newProd);
  localStorage.setItem("emily_food_products", JSON.stringify(products));

  newProdImageData = "";
  document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
  document.getElementById("add-product-modal").classList.add("hidden");
  document.getElementById("add-product-form").reset();
  document.getElementById("new-prod-pack-label-wrap").classList.add("hidden");

  renderCategories();
  renderProducts();
  renderManagerInventory();
  updateManagerBadges();
  showToast(`✓ Đã thêm "${nameVi}". Bấm "Lưu vào file code (script.js)" để ghi vĩnh viễn.`);
}

function handleDeleteProduct(productId) {
  const index = products.findIndex(p => p.id === productId);
  if (index === -1) return;

  const targetProd = products[index];
  const ok = confirm(`Bạn có chắc muốn xóa sản phẩm "${targetProd.name.vi}" (${targetProd.lot}) khỏi cửa hàng không?`);
  if (!ok) return;

  products.splice(index, 1);
  localStorage.setItem("emily_food_products", JSON.stringify(products));

  cart = cart.filter(item => item.productId !== productId);
  saveCart();
  renderCart();

  renderCategories();
  renderProducts();
  renderManagerInventory();
  updateManagerBadges();
  showToast(`🗑️ Đã xóa "${targetProd.name.vi}". Bấm "Lưu vào file code (script.js)" để cập nhật vĩnh viễn.`);
}

function openRestockModal(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  activeRestockProductId = productId;

  const stockUnit = getStockUnitText(prod, "vi");
  document.getElementById("restock-product-name").textContent = `${prod.name.vi} (Hiện còn: ${prod.stock} ${stockUnit})`;
  document.getElementById("restock-qty-label").textContent = `Số lượng nhập thêm (${stockUnit})`;
  document.getElementById("restock-lot-input").value = prod.lot;
  document.getElementById("restock-kg-input").value = prod.sellMode === "weight" ? "10" : "20";
  document.getElementById("restock-modal").classList.remove("hidden");
}

function handleRestockSubmit(e) {
  e.preventDefault();
  const prod = products.find(p => p.id === activeRestockProductId);
  if (!prod) return;

  const addQty = Number(document.getElementById("restock-kg-input").value);
  const newLot = document.getElementById("restock-lot-input").value.trim();

  prod.stock = Math.round((prod.stock + addQty) * 100) / 100;
  if (newLot) prod.lot = newLot;

  localStorage.setItem("emily_food_products", JSON.stringify(products));
  document.getElementById("restock-modal").classList.add("hidden");
  renderProducts();
  renderManagerInventory();
  updateManagerBadges();
  showToast(`✓ Đã nhập kho thành công cho "${prod.name.vi}"`);
}

/* ==========================================================================
   9. LƯU DANH SÁCH SẢN PHẨM TRỰC TIẾP VÀO TỆP SCRIPT.JS
   ========================================================================== */
async function exportUpdatedCodeToJs() {
  try {
    let sourceText = "";
    try {
      const res = await fetch("script.js", { cache: "no-store" });
      if (res.ok) sourceText = await res.text();
    } catch (err) {
      sourceText = "";
    }

    const serializedProducts = JSON.stringify(products, null, 2);
    const replacementBlock =
      `/* === DEFAULT_PRODUCTS_START === */\nconst DEFAULT_PRODUCTS = ${serializedProducts};\n/* === DEFAULT_PRODUCTS_END === */`;

    let outputContent = "";
    if (sourceText && sourceText.includes("/* === DEFAULT_PRODUCTS_START === */")) {
      outputContent = sourceText.replace(
        /\/\* === DEFAULT_PRODUCTS_START === \*\/[\s\S]*?\/\* === DEFAULT_PRODUCTS_END === \*\//,
        replacementBlock
      );
    } else {
      outputContent = `// Dữ liệu sản phẩm Emily Food đã cập nhật lúc ${new Date().toLocaleString("vi-VN")}\n// Thay thế đoạn DEFAULT_PRODUCTS trong script.js bằng khối dưới đây:\n\n${replacementBlock}\n`;
    }

    const blob = new Blob([outputContent], { type: "application/javascript;charset=utf-8" });
    if (window.showSaveFilePicker) {
      const handle = await window.showSaveFilePicker({
        suggestedName: "script.js",
        types: [{ description: "JavaScript File", accept: { "text/javascript": [".js"] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      showToast("💾 Đã ghi đè dữ liệu sản phẩm mới vào tệp script.js!");
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "script.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("💾 Đã tải xuống tệp script.js mới — hãy chép đè vào thư mục web của bạn.");
    }
  } catch (err) {
    if (err.name !== "AbortError") {
      showToast("Không thể lưu tệp tự động. Vui lòng thử lại!");
    }
  }
}

/* ==========================================================================
   10. QUẢN LÝ ĐƠN HÀNG & PHIẾU SƠ CHẾ
   ========================================================================== */
function renderManagerOrders() {
  const pillsWrap = document.getElementById("mgr-order-status-pills");
  const listWrap = document.getElementById("mgr-orders-list");
  if (!pillsWrap || !listWrap) return;

  const statuses = ["all", "new", "preparing", "delivering", "completed", "cancelled"];
  const statusLabels = {
    all: `Tất cả (${orders.length})`,
    new: `Mới (${orders.filter(o => o.status === "new").length})`,
    preparing: `Đang sơ chế (${orders.filter(o => o.status === "preparing").length})`,
    delivering: `Đang giao (${orders.filter(o => o.status === "delivering").length})`,
    completed: `Hoàn thành (${orders.filter(o => o.status === "completed").length})`,
    cancelled: `Đã hủy (${orders.filter(o => o.status === "cancelled").length})`
  };

  pillsWrap.innerHTML = statuses.map(st => `
    <button type="button" class="status-pill-btn ${mgrOrderStatusFilter === st ? "active" : ""}" data-action="filter-mgr-orders" data-status="${st}">
      ${statusLabels[st]}
    </button>
  `).join("");

  const filteredOrders = mgrOrderStatusFilter === "all"
    ? orders
    : orders.filter(o => o.status === mgrOrderStatusFilter);

  if (filteredOrders.length === 0) {
    listWrap.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:32px 0;">Chưa có đơn hàng nào trong mục này.</p>`;
    return;
  }

  listWrap.innerHTML = filteredOrders.map(ord => {
    const meta = ORDER_STATUS_META[ord.status] || ORDER_STATUS_META.new;
    const itemsHtml = ord.items.map(it => `
      <div style="font-size:13px;padding:4px 0;display:flex;justify-content:space-between;gap:10px;">
        <span>• <strong>${it.name}</strong> (${it.packDesc} × ${it.qty}) — <em>${it.cutStyle}</em> [${it.lot}]</span>
        <span style="font-weight:700;">${formatVND(it.unitPrice * it.qty)}</span>
      </div>
    `).join("");

    return `
      <div class="order-card-mgr">
        <div class="order-card-header">
          <div>
            <span style="font-family:monospace;font-weight:800;font-size:15px;color:var(--accent-wine);">${ord.id}</span>
            <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${ord.createdAt}</span>
            <div style="font-size:13.5px;font-weight:700;margin-top:4px;">
              ${ord.customerName} — <a href="tel:${ord.customerPhone}" style="color:var(--accent-sea);">${ord.customerPhone}</a>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);">${ord.customerAddress} • Thanh toán: <strong>${ord.payment}</strong></div>
            ${ord.note ? `<div style="font-size:12px;color:var(--accent-wine);margin-top:2px;">Ghi chú: ${ord.note}</div>` : ""}
          </div>
          <div style="text-align:right;">
            <span class="order-status-badge ${meta.badgeClass}">${meta.label}</span>
            <div style="font-size:17px;font-weight:800;color:var(--accent-wine);margin-top:6px;">${formatVND(ord.totalAmount)}</div>
          </div>
        </div>

        <div>${itemsHtml}</div>

        <div class="order-dispatch-bar">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-dispatch" data-action="open-slip-modal" data-id="${ord.id}">🖨️ In phiếu sơ chế</button>
            <button type="button" class="btn-dispatch zalo" data-action="dispatch-zalo" data-id="${ord.id}">💬 Gửi Zalo</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <select class="form-select" style="padding:6px 10px;font-size:12px;width:auto;" data-action="change-order-status" data-id="${ord.id}">
              <option value="new" ${ord.status === "new" ? "selected" : ""}>Mới tiếp nhận</option>
              <option value="preparing" ${ord.status === "preparing" ? "selected" : ""}>Đang sơ chế</option>
              <option value="delivering" ${ord.status === "delivering" ? "selected" : ""}>Đang giao lạnh</option>
              <option value="completed" ${ord.status === "completed" ? "selected" : ""}>Hoàn thành</option>
              <option value="cancelled" ${ord.status === "cancelled" ? "selected" : ""}>Hủy đơn (Hoàn kho)</option>
            </select>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function updateOrderStatus(orderId, newStatus) {
  const ord = orders.find(o => o.id === orderId);
  if (!ord || ord.status === newStatus) return;

  if (newStatus === "cancelled" && ord.status !== "cancelled") {
    ord.items.forEach(it => {
      const prod = products.find(p => p.id === it.productId);
      if (prod) {
        prod.stock = Math.round((prod.stock + (it.weightFactor || 1) * it.qty) * 100) / 100;
      }
    });
    localStorage.setItem("emily_food_products", JSON.stringify(products));
    renderProducts();
    renderManagerInventory();
  }

  ord.status = newStatus;
  localStorage.setItem("emily_food_orders", JSON.stringify(orders));
  renderManagerOrders();
  renderManagerKPIs();
  updateManagerBadges();
  showToast(`✓ Đã cập nhật trạng thái đơn ${orderId}`);
}

function buildSlipText(ord) {
  const lines = [
    `==========================================`,
    `   ${storeConfig.name.toUpperCase()} — PHIẾU SƠ CHẾ & GIAO NHẬN`,
    `==========================================`,
    `Mã đơn   : ${ord.id}`,
    `Thời gian: ${ord.createdAt}`,
    `Khách    : ${ord.customerName} (${ord.customerPhone})`,
    `Giao nhận: ${ord.customerAddress}`,
    `Thanh toán: ${ord.payment}`,
    ord.note ? `Ghi chú  : ${ord.note}` : null,
    `------------------------------------------`,
    `CHI TIẾT SẢN PHẨM:`,
    ...ord.items.map((it, idx) =>
      `${idx + 1}. ${it.name} [${it.lot}]\n   SL: ${it.packDesc} x ${it.qty} | Sơ chế: ${it.cutStyle}`
    ),
    `------------------------------------------`,
    `TỔNG CỘNG: ${formatVND(ord.totalAmount)}`,
    `Hotline  : ${storeConfig.hotline}`,
    `==========================================`
  ].filter(Boolean);
  return lines.join("\n");
}

function openSlipModal(orderId) {
  const ord = orders.find(o => o.id === orderId);
  if (!ord) return;
  currentSlipText = buildSlipText(ord);
  document.getElementById("printable-slip-area").textContent = currentSlipText;
  document.getElementById("slip-modal").classList.remove("hidden");
}

function fillStoreSettingsForm() {
  document.getElementById("cfg-store-name").value = storeConfig.name;
  document.getElementById("cfg-store-address").value = storeConfig.address;
  document.getElementById("cfg-store-hotline").value = storeConfig.hotline;
  document.getElementById("cfg-store-hours").value = storeConfig.hours;
  document.getElementById("cfg-mgr-zalo").value = storeConfig.managerZalo;
  document.getElementById("cfg-mgr-email").value = storeConfig.managerEmail;
  document.getElementById("cfg-mgr-password").value = storeConfig.managerPassword;
}

/* ==========================================================================
   11. BỘ LẮNG NGHE SỰ KIỆN TOÀN TRANG (EVENT DELEGATION)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  syncStoreConfigUI();
  renderCategories();
  renderProducts();
  renderCart();
  checkRoute();

  window.addEventListener("hashchange", checkRoute);

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const action = target.getAttribute("data-action");

    switch (action) {
      case "set-lang":
        applyLanguage(target.getAttribute("data-lang"));
        break;

      case "toggle-mobile-nav":
        document.getElementById("mobile-nav-drawer")?.classList.toggle("hidden");
        break;

      case "toggle-mobile-sidebar":
        document.getElementById("shop-sidebar")?.classList.toggle("mobile-collapsed");
        break;

      case "select-category": {
        activeCategory = target.getAttribute("data-category") || "all";
        document.getElementById("mobile-nav-drawer")?.classList.add("hidden");
        renderCategories();
        renderProducts();
        if (target.getAttribute("data-scroll") === "shop") {
          document.getElementById("shop-section")?.scrollIntoView({ behavior: "smooth" });
        }
        break;
      }

      case "apply-price": {
        const slider = document.getElementById("price-slider-input");
        maxPriceFilter = Number(slider?.value || 5000000);
        renderProducts();
        break;
      }

      case "reset-filters": {
        activeCategory = "all";
        maxPriceFilter = 5000000;
        searchKeyword = "";
        sortOrder = "default";
        const slider = document.getElementById("price-slider-input");
        if (slider) slider.value = 5000000;
        const sliderLabel = document.getElementById("price-slider-value");
        if (sliderLabel) sliderLabel.textContent = formatVND(5000000);
        const dSearch = document.getElementById("desktop-search-input");
        const mSearch = document.getElementById("mobile-search-input");
        const sortSel = document.getElementById("sort-select");
        if (dSearch) dSearch.value = "";
        if (mSearch) mSearch.value = "";
        if (sortSel) sortSel.value = "default";
        document.getElementById("mobile-nav-drawer")?.classList.add("hidden");
        renderCategories();
        renderProducts();
        break;
      }

      case "open-product-modal":
        openProductModal(target.getAttribute("data-id"));
        break;

      case "close-product-modal":
        closeProductModal();
        break;

      case "select-modal-weight":
        modalSelectedWeight = Number(target.getAttribute("data-weight"));
        document.getElementById("weight-opt-500")?.classList.toggle("active", modalSelectedWeight === 0.5);
        document.getElementById("weight-opt-1000")?.classList.toggle("active", modalSelectedWeight === 1);
        break;

      case "modal-qty-delta": {
        const delta = Number(target.getAttribute("data-delta"));
        modalQty = Math.max(1, modalQty + delta);
        document.getElementById("modal-qty-display").textContent = modalQty;
        break;
      }

      case "confirm-modal-add": {
        if (!activeModalProductId) return;
        const cutStyle = document.getElementById("modal-cut-select")?.value || "";
        const note = document.getElementById("modal-butcher-note")?.value.trim() || "";
        addToCart(activeModalProductId, modalSelectedWeight, modalQty, cutStyle, note);
        closeProductModal();
        break;
      }

      case "quick-add-cart":
        addToCart(target.getAttribute("data-id"), 0.5, 1);
        break;

      case "remove-cart-item":
        removeFromCart(Number(target.getAttribute("data-index")));
        break;

      case "open-cart":
        document.getElementById("order-success-banner")?.classList.add("hidden");
        document.getElementById("cart-drawer")?.classList.remove("hidden");
        break;

      case "close-cart":
        document.getElementById("cart-drawer")?.classList.add("hidden");
        break;

      case "dismiss-order-success":
        document.getElementById("order-success-banner")?.classList.add("hidden");
        document.getElementById("cart-drawer")?.classList.add("hidden");
        break;

      case "set-delivery-mode": {
        deliveryMode = target.getAttribute("data-mode");
        document.getElementById("deliv-btn-express")?.classList.toggle("active", deliveryMode === "express");
        document.getElementById("deliv-btn-pickup")?.classList.toggle("active", deliveryMode === "pickup");
        const pickupBox = document.getElementById("single-store-pickup-info");
        const addrWrap = document.getElementById("chk-address-wrap");
        const addrInput = document.getElementById("chk-address");
        if (deliveryMode === "pickup") {
          pickupBox?.classList.remove("hidden");
          addrWrap?.classList.add("hidden");
          if (addrInput) addrInput.required = false;
        } else {
          pickupBox?.classList.add("hidden");
          addrWrap?.classList.remove("hidden");
          if (addrInput) addrInput.required = true;
        }
        break;
      }

      case "open-manager-route":
        window.location.hash = "#/quan-ly";
        break;

      case "cancel-manager-auth":
        document.getElementById("manager-auth-modal")?.classList.add("hidden");
        if (window.location.hash === "#/quan-ly") {
          window.location.hash = "#/cua-hang";
        }
        break;

      case "go-storefront":
        window.location.hash = "#/cua-hang";
        break;

      case "manager-logout":
        sessionStorage.removeItem("emily_food_mgr_auth");
        window.location.hash = "#/cua-hang";
        showToast("Đã đăng xuất khỏi Cổng Quản Trị.");
        break;

      case "switch-mgr-tab": {
        const tab = target.getAttribute("data-tab");
        document.querySelectorAll(".mgr-tab-btn").forEach(btn => {
          btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
        });
        ["inventory", "orders", "settings"].forEach(name => {
          document.getElementById(`mgr-tab-${name}`)?.classList.toggle("hidden", name !== tab);
        });
        break;
      }

      case "open-add-product-modal":
        document.getElementById("add-product-modal")?.classList.remove("hidden");
        break;

      case "close-add-product-modal":
        newProdImageData = "";
        document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
        document.getElementById("add-product-modal")?.classList.add("hidden");
        break;

      case "clear-new-prod-image": {
        newProdImageData = "";
        const urlInput = document.getElementById("new-prod-image-url");
        const fileInput = document.getElementById("new-prod-image-file");
        if (urlInput) urlInput.value = "";
        if (fileInput) fileInput.value = "";
        document.getElementById("new-prod-image-preview-wrap")?.classList.add("hidden");
        break;
      }

      case "open-restock-modal":
        openRestockModal(target.getAttribute("data-id"));
        break;

      case "close-restock-modal":
        document.getElementById("restock-modal")?.classList.add("hidden");
        break;

      case "delete-product":
        handleDeleteProduct(target.getAttribute("data-id"));
        break;

      case "export-code-js":
        exportUpdatedCodeToJs();
        break;

      case "filter-mgr-orders":
        mgrOrderStatusFilter = target.getAttribute("data-status") || "all";
        renderManagerOrders();
        break;

      case "open-slip-modal":
        openSlipModal(target.getAttribute("data-id"));
        break;

      case "close-slip-modal":
        document.getElementById("slip-modal")?.classList.add("hidden");
        break;

      case "trigger-window-print":
        window.print();
        break;

      case "copy-slip-text":
        navigator.clipboard?.writeText(currentSlipText);
        showToast("📋 Đã sao chép nội dung phiếu sơ chế!");
        break;

      case "dispatch-zalo": {
        const ord = orders.find(o => o.id === target.getAttribute("data-id"));
        if (ord) {
          navigator.clipboard?.writeText(buildSlipText(ord));
          window.open(`https://zalo.me/${storeConfig.managerZalo.replace(/\s+/g, "")}`, "_blank");
          showToast("💬 Đã chép phiếu đơn & mở Zalo Quản lý!");
        }
        break;
      }
    }
  });

  document.addEventListener("input", (e) => {
    const action = e.target.getAttribute("data-action");
    if (action === "search-input") {
      searchKeyword = e.target.value.trim();
      const dSearch = document.getElementById("desktop-search-input");
      const mSearch = document.getElementById("mobile-search-input");
      if (dSearch && dSearch !== e.target) dSearch.value = searchKeyword;
      if (mSearch && mSearch !== e.target) mSearch.value = searchKeyword;
      renderProducts();
    } else if (action === "price-slide") {
      const val = Number(e.target.value);
      const label = document.getElementById("price-slider-value");
      if (label) label.textContent = formatVND(val);
    } else if (action === "mgr-inv-search") {
      renderManagerInventory();
    } else if (action === "preview-new-prod-url") {
      newProdImageData = "";
      const val = e.target.value.trim();
      const prevWrap = document.getElementById("new-prod-image-preview-wrap");
      const prevImg = document.getElementById("new-prod-image-preview");
      const prevStatus = document.getElementById("new-prod-image-status");
      if (val) {
        if (prevImg) prevImg.src = val;
        if (prevStatus) prevStatus.textContent = `Đường dẫn: ${val}`;
        prevWrap?.classList.remove("hidden");
      } else {
        prevWrap?.classList.add("hidden");
      }
    }
  });

  document.addEventListener("change", (e) => {
    const action = e.target.getAttribute("data-action");
    if (action === "sort-change") {
      sortOrder = e.target.value;
      renderProducts();
    } else if (action === "change-sell-mode") {
      const mode = e.target.value;
      const packWrap = document.getElementById("new-prod-pack-label-wrap");
      const priceLabel = document.getElementById("new-prod-price-label");
      const stockLabel = document.getElementById("new-prod-stock-label");

      if (mode === "weight") {
        packWrap?.classList.add("hidden");
        if (priceLabel) priceLabel.textContent = "Giá bán / KG (₫) *";
        if (stockLabel) stockLabel.textContent = "Tồn kho ban đầu (KG) *";
      } else {
        packWrap?.classList.remove("hidden");
        const unitName = mode === "tray" ? "Khay" : "Gói";
        if (priceLabel) priceLabel.textContent = `Giá bán / ${unitName} (₫) *`;
        if (stockLabel) stockLabel.textContent = `Tồn kho ban đầu (${unitName}) *`;
      }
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
          newProdImageData = canvas.toDataURL("image/webp", 0.85);

          const urlInput = document.getElementById("new-prod-image-url");
          if (urlInput) urlInput.value = file.name;
          const prevWrap = document.getElementById("new-prod-image-preview-wrap");
          const prevImg = document.getElementById("new-prod-image-preview");
          const prevStatus = document.getElementById("new-prod-image-status");
          if (prevImg) prevImg.src = newProdImageData;
          if (prevStatus) prevStatus.textContent = `Đã tải ảnh: ${file.name}`;
          prevWrap?.classList.remove("hidden");
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    } else if (action === "change-order-status") {
      updateOrderStatus(e.target.getAttribute("data-id"), e.target.value);
    }
  });

  document.addEventListener("submit", (e) => {
    const action = e.target.getAttribute("data-action");
    if (action === "submit-order") {
      handleCheckoutSubmit(e);
    } else if (action === "submit-manager-auth") {
      e.preventDefault();
      const pass = document.getElementById("mgr-login-password").value;
      if (pass === storeConfig.managerPassword) {
        sessionStorage.setItem("emily_food_mgr_auth", "true");
        document.getElementById("manager-auth-modal").classList.add("hidden");
        checkRoute();
      } else {
        document.getElementById("mgr-auth-error").classList.remove("hidden");
      }
    } else if (action === "submit-new-product") {
      handleCreateNewProduct(e);
    } else if (action === "submit-restock") {
      handleRestockSubmit(e);
    } else if (action === "save-store-settings") {
      e.preventDefault();
      storeConfig = {
        name: document.getElementById("cfg-store-name").value.trim(),
        address: document.getElementById("cfg-store-address").value.trim(),
        hotline: document.getElementById("cfg-store-hotline").value.trim(),
        hours: document.getElementById("cfg-store-hours").value.trim(),
        managerZalo: document.getElementById("cfg-mgr-zalo").value.trim(),
        managerEmail: document.getElementById("cfg-mgr-email").value.trim(),
        managerPassword: document.getElementById("cfg-mgr-password").value.trim()
      };
      localStorage.setItem("emily_food_store", JSON.stringify(storeConfig));
      syncStoreConfigUI();
      showToast("✓ Đã lưu cấu hình cửa hàng Emily Food!");
    }
  });
});

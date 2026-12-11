(function () {
  "use strict";

  // =========================================================================
  // 1. DANH SÁCH 33 SẢN PHẨM CỐ ĐỊNH TRÍCH XUẤT TỪ THỰC ĐƠN EMILY FOOD
  // =========================================================================
  const DEFAULT_PRODUCTS = [
    // --- HẢI SẢN / SEAFOOD (11 sản phẩm) ---
    {
  id: "ef-01",
  name: { vi: "Thăn Ngoại Bò Wagyu A5 Miyazaki", en: "Miyazaki A5 Wagyu Striploin" },
  category: "beef",
  origin: "Nhật Bản",
  sellMode: "weight",
  price: 3200000,
  image: "image/Bạch tuộc trộn mù tạt 500g.png", // <-- ĐƯA ĐƯỜNG DẪN ẢNH THẬT CỦA SẢN PHẨM VÀO ĐÂY
  desc: {
    vi: "Vân mỡ cẩm thạch BMS 10-12 tan chảy, cắt steak chuẩn độ dày 2.5cm.",
    en: "BMS 10-12 marbling, custom cut 2.5cm steak."
  }
},
    {
      id: "ef-sea-02",
      name: { vi: "Tôm đỏ Argentina 2kg", en: "Argentine Red Shrimp" },
      category: "seafood",
      origin: "Argentina",
      sellMode: "fixed",
      packLabel: "Hộp 2kg",
      price: 900000,
      desc: {
        vi: "Tôm đỏ tự nhiên vùng biển sâu Argentina, thịt chắc ngọt đậm vị, đóng hộp nguyên 2kg.",
        en: "Wild-caught Argentine red shrimp, sweet and firm meat, 2kg box."
      }
    },
    {
      id: "ef-sea-03",
      name: { vi: "Mang cá Hamachi Nhật", en: "Buri Kama" },
      category: "seafood",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 450000,
      desc: {
        vi: "Phần má & mang cá cam Nhật Bản béo ngậy, giàu Omega-3, tuyệt hảo khi nướng muối hoặc sốt Teriyaki.",
        en: "Rich, fatty Japanese yellowtail collar, ideal for salt-grilling or Teriyaki."
      }
    },
    {
      id: "ef-sea-04",
      name: { vi: "Nõn tôm thẻ Cà Mau", en: "Frozen peeled shrimp" },
      category: "seafood",
      origin: "Việt Nam",
      sellMode: "weight",
      packLabel: "",
      price: 315000,
      desc: {
        vi: "Tôm thẻ tươi Cà Mau bóc nõn sạch chỉ lưng, thịt giòn ngọt, tiện lợi chế biến ngay.",
        en: "Fresh Ca Mau peeled whiteleg shrimp, deveined and ready to cook."
      }
    },
    {
      id: "ef-sea-05",
      name: { vi: "Lươn nướng 200g", en: "Japanese Roasted Eel 200g" },
      category: "seafood",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Gói 200g",
      price: 250000,
      desc: {
        vi: "Lươn Nhật nướng sốt Kabayaki đậm đà, đóng gói hút chân không 200g, chỉ cần làm nóng là dùng ngay.",
        en: "Japanese grilled eel in Kabayaki glaze, vacuum-packed 200g."
      }
    },
    {
      id: "ef-sea-06",
      name: { vi: "Cồi sò điệp baby", en: "Bay Scallops Meat" },
      category: "seafood",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 275000,
      desc: {
        vi: "Cồi sò điệp baby trắng ngần, ngọt thanh, thích hợp áp chảo bơ tỏi, nấu súp hoặc xào rau củ.",
        en: "Tender, sweet bay scallop meat, great for garlic butter pan-searing or soups."
      }
    },
    {
      id: "ef-sea-07",
      name: { vi: "Cồi sò điệp Nhật Sashimi (Size M)", en: "Hokkaido Japan Frozen Scallop Meat" },
      category: "seafood",
      origin: "Hokkaido, Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 2550000,
      desc: {
        vi: "Cồi sò điệp Hokkaido chuẩn Sashimi size M, thớ thịt dày mềm mịn và ngọt sâu.",
        en: "Sashimi-grade Hokkaido scallop meat (Size M), thick and naturally sweet."
      }
    },
    {
      id: "ef-sea-08",
      name: { vi: "Bào ngư Úc 8~10pcs/kg", en: "Premium Abalone Australia Yumbah" },
      category: "seafood",
      origin: "Úc",
      sellMode: "weight",
      packLabel: "",
      price: 1590000,
      desc: {
        vi: "Bào ngư viền xanh Úc Yumbah cao cấp cỡ 8–10 con/kg, thịt giòn ngọt giàu dinh dưỡng.",
        en: "Premium Australian Yumbah abalone (8–10 pcs/kg), crisp texture and rich flavor."
      }
    },
    {
      id: "ef-sea-09",
      name: { vi: "Bào ngư Nissi 10~12pcs/kg", en: "Abalone brand Nissi" },
      category: "seafood",
      origin: "Nhập khẩu",
      sellMode: "weight",
      packLabel: "",
      price: 495000,
      desc: {
        vi: "Bào ngư thương hiệu Nissi cỡ 10–12 con/kg, thích hợp hầm thuốc bắc, nấu cháo hoặc hấp gừng.",
        en: "Nissi brand abalone (10–12 pcs/kg), ideal for herbal stews, congee, or steaming."
      }
    },
    {
      id: "ef-sea-10",
      name: { vi: "Ruột thịt Hàu Nhật", en: "Oyster Meat Japanese" },
      category: "seafood",
      origin: "Hiroshima, Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 790000,
      desc: {
        vi: "Ruột hàu sữa Hiroshima căng mọng béo ngậy, làm sạch sẵn, chuyên dùng chiên xù, nấu lẩu hoặc nướng phô mai.",
        en: "Plump Hiroshima oyster meat, cleaned and ready for frying, hotpot, or baking."
      }
    },
    {
      id: "ef-sea-11",
      name: { vi: "Vẹm xanh NewZealand", en: "Half Shell Green Mussel" },
      category: "seafood",
      origin: "New Zealand",
      sellMode: "weight",
      packLabel: "",
      price: 340000,
      desc: {
        vi: "Vẹm xanh tách nửa vỏ nhập khẩu New Zealand, thịt dày ngọt, hợp nướng mỡ hành hoặc sốt rượu vang trắng.",
        en: "New Zealand half-shell green mussels, plump and sweet."
      }
    },
    {
      id: "ef-sea-12",
      name: { vi: "Hàu nguyên vỏ Sashimi 6~8 con/kg", en: "Oyster With Shell sashimi grade" },
      category: "seafood",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 365000,
      desc: {
        vi: "Hàu sữa nguyên vỏ chuẩn Sashimi size lớn 6–8 con/kg, béo ngậy thanh mát.",
        en: "Sashimi-grade whole shell oysters (6–8 pcs/kg), creamy and refreshing."
      }
    },

    // --- THỊT BÒ / BEEF (10 sản phẩm) ---
    {
      id: "ef-beef-01",
      name: { vi: "Thăn ngoại bò Wagyu A5 Nhật", en: "Grade A5 - Japanese Wagyu Beef Striploin" },
      category: "beef",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 3150000,
      desc: {
        vi: "Thăn ngoại bò Wagyu Nhật hạng A5 thượng hạng, vân mỡ cẩm thạch dày đặc tan ngay đầu lưỡi.",
        en: "Top-grade A5 Japanese Wagyu striploin with intense marbling that melts on the palate."
      }
    },
    {
      id: "ef-beef-02",
      name: { vi: "Thăn ngoại bò Wagyu A3 Nhật", en: "Grade A3 - Japanese Wagyu Beef Striploin" },
      category: "beef",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 2090000,
      desc: {
        vi: "Thăn ngoại bò Wagyu Nhật hạng A3 cân bằng hoàn hảo giữa độ mềm béo của vân mỡ và vị ngọt thịt bò.",
        en: "Grade A3 Japanese Wagyu striploin balancing rich marbling with deep beef flavor."
      }
    },
    {
      id: "ef-beef-03",
      name: { vi: "Thăn lưng bò Úc Hokubee (tròn)", en: "Meltique beef Hokubee Ribeye" },
      category: "beef",
      origin: "Úc",
      sellMode: "weight",
      packLabel: "",
      price: 790000,
      desc: {
        vi: "Thăn lưng bò Úc Hokubee khoanh tròn mềm mọng nhờ công nghệ tạo vân mỡ kiểu Nhật, làm steak cực ngon.",
        en: "Round-cut Australian Hokubee Meltique ribeye, tender and juicy for steaks."
      }
    },
    {
      id: "ef-beef-04",
      name: { vi: "Thăn ngoại bò Úc Hokubee (oval)", en: "Meltique beef Hokubee Striploin" },
      category: "beef",
      origin: "Úc",
      sellMode: "weight",
      packLabel: "",
      price: 760000,
      desc: {
        vi: "Thăn ngoại bò Úc Hokubee dáng oval có viền mỡ thơm ngậy, giữ độ ẩm tốt khi áp chảo hoặc nướng.",
        en: "Oval-cut Australian Hokubee Meltique striploin with flavorful fat cap."
      }
    },
    {
      id: "ef-beef-05",
      name: { vi: "Thịt bò Okini", en: "Okini beef" },
      category: "beef",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 750000,
      desc: {
        vi: "Thịt bò Okini đóng gói hút chân không tiêu chuẩn, thớ thịt mềm mịn, chế biến đa dạng món Á – Âu.",
        en: "Vacuum-packed Okini beef, tender texture suitable for Asian and Western dishes."
      }
    },
    {
      id: "ef-beef-06",
      name: { vi: "Lõi rùa (lõi bắp) bò Mỹ", en: "US beef Heel Musclert Ribs" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 495000,
      desc: {
        vi: "Lõi bắp hoa bò Mỹ nhiều đường gân giòn sần sật xen kẽ thịt ngọt, lý tưởng nhúng lẩu, hầm hoặc ngâm mắm.",
        en: "US beef heel muscle with crisp tendon marbling, ideal for hotpot or braising."
      }
    },
    {
      id: "ef-beef-07",
      name: { vi: "Dẻ sườn bò Mỹ không xương", en: "US Beef Ribs Finger" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 550000,
      desc: {
        vi: "Dẻ sườn bò Mỹ rút xương đậm vị, xen lẫn gân mỡ thơm béo, ngon nhất khi nướng BBQ, kho hoặc sốt vang.",
        en: "Boneless US beef rib fingers, rich flavor perfect for BBQ grilling or stews."
      }
    },
    {
      id: "ef-beef-08",
      name: { vi: "Lõi nạc vai bò Mỹ", en: "US Top Blade" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 470000,
      desc: {
        vi: "Lõi nạc vai bò Mỹ có đường gân mỏng giòn nhẹ ở giữa, mềm ngọt tự nhiên, hợp làm steak hoặc nướng.",
        en: "US Top Blade with characteristic tender center line, versatile for steak and grilling."
      }
    },
    {
      id: "ef-beef-09",
      name: { vi: "Ba chỉ bò Mỹ cuộn", en: "Short Plate Beef" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 290000,
      desc: {
        vi: "Ba chỉ bò Mỹ thái lát mỏng cuộn sẵn tiện lợi, tỉ lệ nạc mỡ hài hòa cho các bữa lẩu và nướng tại nhà.",
        en: "Sliced and rolled US short plate beef, balanced lean-to-fat ratio for hotpot & BBQ."
      }
    },
    {
      id: "ef-beef-10",
      name: { vi: "Sườn non bò Mỹ cắt nướng", en: "US Beef Short Ribs" },
      category: "beef",
      origin: "Hoa Kỳ",
      sellMode: "weight",
      packLabel: "",
      price: 550000,
      desc: {
        vi: "Sườn non bò Mỹ có xương cắt lát chuẩn độ dày nướng BBQ, vân mỡ đan xen mềm thơm đậm đà.",
        en: "Bone-in US beef short ribs cut for grilling, richly marbled and flavorful."
      }
    },

    // --- THỰC PHẨM CHAY / VEGETARIAN (5 sản phẩm) ---
    {
      id: "ef-veg-01",
      name: { vi: "Salad Rong biển trộn dầu mè Nhật (Hộp 2kg)", en: "Seasoned Seaweed Salad (2kg Box)" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Hộp 2kg",
      price: 850000,
      desc: {
        vi: "Salad rong biển tươi giòn trộn dầu mè rang thơm lừng, hộp lớn 2kg tiết kiệm cho gia đình và nhà hàng.",
        en: "Crisp seasoned seaweed salad with roasted sesame oil in an economical 2kg box."
      }
    },
    {
      id: "ef-veg-02",
      name: { vi: "Salad Rong biển trộn dầu mè Nhật (Túi chiết)", en: "Seasoned Seaweed Salad (Repacked)" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "weight",
      packLabel: "",
      price: 460000,
      desc: {
        vi: "Salad rong biển trộn dầu mè Nhật đóng túi chiết linh hoạt theo kg, rã đông là thưởng thức ngay.",
        en: "Seasoned Japanese seaweed salad repacked by weight, thaw and serve."
      }
    },
    {
      id: "ef-veg-03",
      name: { vi: "Đậu hũ chiên 60 miếng ~1kg", en: "Fried tofu" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Túi 60 miếng (~1kg)",
      price: 280000,
      desc: {
        vi: "Vỏ đậu hũ chiên kiểu Nhật (Inari Age) 60 miếng mềm xốp thấm vị, chuyên dùng cuộn cơm sushi chay hoặc nấu lẩu.",
        en: "Japanese seasoned fried tofu pouches (60 pcs, ~1kg), ideal for Inari sushi or hotpot."
      }
    },
    {
      id: "ef-veg-04",
      name: { vi: "Măng Menma J 1kg", en: "Seasoned Bamboo Shoot" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Gói 1kg",
      price: 480000,
      desc: {
        vi: "Măng tre non tẩm gia vị kiểu Nhật giòn ngọt tự nhiên, dùng ăn kèm mì Ramen, cơm trộn hoặc khai vị chay.",
        en: "Japanese seasoned bamboo shoots, crisp and savory topping for Ramen or rice bowls."
      }
    },
    {
      id: "ef-veg-05",
      name: { vi: "Gừng hồng 250g", en: "Pickled Pink Ginger slice" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Gói 250g",
      price: 70000,
      desc: {
        vi: "Gừng non muối chua ngọt kiểu Nhật (Gari) thái lát mỏng, giúp cân bằng vị giác khi ăn kèm sushi và sashimi.",
        en: "Thinly sliced Japanese sweet pickled pink ginger (Gari), 250g pack."
      }
    },
    {
      id: "ef-veg-06",
      name: { vi: "Đậu Nhật 400g", en: "Cooked soy beans Edamame" },
      category: "vegetarian",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Gói 400g",
      price: 70000,
      desc: {
        vi: "Đậu nành lông Edamame hấp chín cấp đông giữ nguyên màu xanh mướt và vị bùi ngọt, gói 400g tiện lợi.",
        en: "Steamed and frozen Edamame soybeans in pod, vibrant green and naturally sweet (400g)."
      }
    },

    // --- READY TO COOK (8 sản phẩm) ---
    {
      id: "ef-rtc-01",
      name: { vi: "Đậu hũ cá phô mai 500g", en: "Cheese Fish Tofu" },
      category: "ready-to-cook",
      origin: "Malaysia",
      sellMode: "fixed",
      packLabel: "Gói 500g",
      price: 129000,
      desc: {
        vi: "Đậu hũ cá EB nhân phô mai tan chảy béo thơm, thích hợp thả lẩu, chiên vàng hoặc nướng xiên que.",
        en: "EB fish tofu filled with creamy melted cheese, great for hotpot or frying (500g)."
      }
    },
    {
      id: "ef-rtc-02",
      name: { vi: "Cá viên vị Tôm hùm 500g", en: "Lobster Ball" },
      category: "ready-to-cook",
      origin: "Malaysia",
      sellMode: "fixed",
      packLabel: "Gói 500g",
      price: 119000,
      desc: {
        vi: "Cá viên EB hương vị tôm hùm dai giòn sần sật, gói 500g tiện lợi cho bữa lẩu hoặc món chiên ăn vặt.",
        en: "Bouncy EB lobster-flavored fish balls, 500g pack for hotpot or frying."
      }
    },
    {
      id: "ef-rtc-03",
      name: { vi: "Bánh tôm burger 500g", en: "Shrimp Katsu Burger" },
      category: "ready-to-cook",
      origin: "Nhập khẩu",
      sellMode: "fixed",
      packLabel: "Khay 500g",
      price: 175000,
      desc: {
        vi: "Nhân bánh tôm tẩm bột xù giòn rụm, chiên ngập dầu hoặc nồi chiên không dầu 8 phút là có ngay burger chuẩn vị.",
        en: "Breaded shrimp katsu burger patties (500g), crispy outside and juicy inside."
      }
    },
    {
      id: "ef-rtc-04",
      name: { vi: "Khoai tây chiên", en: "French fries straight cut" },
      category: "ready-to-cook",
      origin: "Nhập khẩu",
      sellMode: "fixed",
      packLabel: "Túi 1kg",
      price: 85000,
      desc: {
        vi: "Khoai tây cắt thẳng cọng chuẩn châu Âu, chiên lên vàng giòn bên ngoài và bùi mềm bên trong.",
        en: "Straight-cut frozen French fries, golden and crispy outside, fluffy inside."
      }
    },
    {
      id: "ef-rtc-05",
      name: { vi: "Nước ép táo đỏ 1L", en: "Red Apple Juice" },
      category: "ready-to-cook",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Chai 1L",
      price: 220000,
      desc: {
        vi: "Nước ép táo đỏ nguyên chất 100% đóng chai thủy tinh 1L, vị ngọt thanh tự nhiên, không thêm đường.",
        en: "100% pure red apple juice in 1L glass bottle, naturally sweet with no added sugar."
      }
    },
    {
      id: "ef-rtc-06",
      name: { vi: "Mì Ramen", en: "Ramen noddle" },
      category: "ready-to-cook",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Lốc 5 vắt",
      price: 199000,
      desc: {
        vi: "Sợi mì Ramen tươi cấp đông Nhật Bản dai mượt chuẩn quán, đóng gói 5 vắt 200g tiện lợi.",
        en: "Authentic Japanese frozen Ramen noodles (5 portions × 200g), springy texture."
      }
    },
    {
      id: "ef-rtc-07",
      name: { vi: "Mì Kiều mạch trà xanh", en: "ChaSoba noddle" },
      category: "ready-to-cook",
      origin: "Kyoto, Nhật Bản",
      sellMode: "fixed",
      packLabel: "Lốc 5 vắt",
      price: 210000,
      desc: {
        vi: "Mì kiều mạch hòa quyện bột trà xanh Uji Kyoto thanh mát, dùng ăn lạnh chấm sốt Tsuyu hoặc ăn nóng.",
        en: "Buckwheat noodles infused with Kyoto Uji green tea, delicious served cold or hot."
      }
    },
    {
      id: "ef-rtc-08",
      name: { vi: "Thanh cua Nhật 500g", en: "Imitation Crabs Stick" },
      category: "ready-to-cook",
      origin: "Nhật Bản",
      sellMode: "fixed",
      packLabel: "Gói 500g",
      price: 280000,
      desc: {
        vi: "Thanh cua Nhật Bản thớ thịt tơi ngọt tự nhiên, dùng cuốn sushi, trộn salad hoặc ăn trực tiếp sau rã đông.",
        en: "Japanese-style crab sticks (500g), tender flaky texture for sushi, salads, or snacking."
      }
    },
    {
      id: "ef-rtc-09",
      name: { vi: "Natto lốc 4 hộp", en: "Hokkaido Natto (4-pack)" },
      category: "ready-to-cook",
      origin: "Hokkaido, Nhật Bản",
      sellMode: "fixed",
      packLabel: "Lốc 4 hộp",
      price: 69000,
      desc: {
        vi: "Đậu tương lên men truyền thống Hokkaido kèm gói sốt mù tạt đặc trưng, giàu lợi khuẩn và vitamin K2.",
        en: "Traditional Hokkaido fermented soybeans (4-cup pack) with tare sauce & mustard."
      }
    },

    // --- CÁC LOẠI KHÁC / IBERICO PORK - LAMB (5 sản phẩm) ---
    {
      id: "ef-oth-01",
      name: { vi: "Gan ngỗng Pháp Rougié (Nguyên túi 20 lát)", en: "Foie Gras Rougié 40/60 (Whole Bag)" },
      category: "other",
      origin: "Pháp",
      sellMode: "weight",
      packLabel: "",
      price: 2950000,
      desc: {
        vi: "Gan ngỗng béo Pháp thương hiệu Rougié cắt lát sẵn chuẩn 40–60g/lát, đóng nguyên túi 20 lát.",
        en: "French Rougié pre-sliced Foie Gras escalopes (40–60g each), whole 20-slice bag."
      }
    },
    {
      id: "ef-oth-02",
      name: { vi: "Gan ngỗng Pháp Rougié (Lát lẻ 40~60g)", en: "Foie Gras Rougié 40/60 (Single Slice)" },
      category: "other",
      origin: "Pháp",
      sellMode: "fixed",
      packLabel: "1 lát lẻ 40~60g",
      price: 170000,
      desc: {
        vi: "Lát lẻ gan ngỗng Pháp Rougié định lượng 40–60g tiện lợi cho khẩu phần áp chảo tại nhà.",
        en: "Single portion French Rougié Foie Gras escalope (40–60g), ready to pan-sear."
      }
    },
    {
      id: "ef-oth-03",
      name: { vi: "Sườn cừu non NewZealand cắt kiểu Pháp", en: "NewZealand Lamb, French cut" },
      category: "other",
      origin: "New Zealand",
      sellMode: "weight",
      packLabel: "",
      price: 1250000,
      desc: {
        vi: "Sườn cừu non Ovation New Zealand lọc sạch mỡ và gân đầu xương kiểu Pháp, thịt mềm thơm không hôi.",
        en: "New Zealand Ovation French-trimmed lamb rack, tender and mild-flavored."
      }
    },
    {
      id: "ef-oth-04",
      name: { vi: "Nạc nọng heo Iberico Legado", en: "Iberian Jowl Meat" },
      category: "other",
      origin: "Tây Ban Nha",
      sellMode: "weight",
      packLabel: "",
      price: 695000,
      desc: {
        vi: "Nạc nọng heo đen Tây Ban Nha Legado giòn mềm xen vân mỡ hạt dẻ đặc trưng, nướng áp chảo cực phẩm.",
        en: "Spanish Legado Iberico pork jowl with rich nutty marbling, prized for grilling."
      }
    },
    {
      id: "ef-oth-05",
      name: { vi: "Sườn bẹ heo Iberico Legado", en: "Legado Iberico Pork Spare Ribs" },
      category: "other",
      origin: "Tây Ban Nha",
      sellMode: "weight",
      packLabel: "",
      price: 439000,
      desc: {
        vi: "Sườn bẹ heo Iberico Legado nhiều thịt, thớ mềm ngọt đậm đà, tuyệt hảo cho món sườn nướng BBQ.",
        en: "Meaty Spanish Legado Iberico pork spare ribs, juicy and sweet for BBQ."
      }
    }
  ];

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
    hours: "08:00 – 19:00 (Thứ 2 – Chủ Nhật)",
    password: "admin123"
  };

  const I18N = {
    vi: {
      nav_home: "Trang chủ",
      nav_products: "Sản phẩm",
      nav_quality: "Chất lượng",
      cart_btn: "Giỏ hàng",
      search_placeholder: "Tìm Wagyu, Cá hồi, Bào ngư, Iberico...",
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
  let orders = loadJSON("emily_food_orders", []);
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
    isManagerLoggedIn: sessionStorage.getItem("ef_mgr_auth") === "1",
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

  function saveOrders() {
    localStorage.setItem("emily_food_orders", JSON.stringify(orders));
  }

  function saveCart() {
    localStorage.setItem("emily_food_cart", JSON.stringify(cart));
  }

  function formatVND(num) {
    return Number(num || 0).toLocaleString("vi-VN") + " ₫";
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
              <div style="font-size:40px;margin-bottom:6px;">${getCategoryIcon(prod.category)}</div>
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
    document.getElementById("modal-product-artwork").innerHTML = `<div style="font-size:48px;">${getCategoryIcon(prod.category)}</div>`;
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
      if (weightLabel) weightLabel.textContent = "1. Quy cách đóng gói cố định:";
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
      if (weightLabel) weightLabel.textContent = "1. Chọn quy cách trọng lượng:";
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
      (item) => item.productId === productId && item.specLabel === specLabel && item.cutNote === cutNote
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: "c-" + Date.now() + Math.random().toString(36).slice(2, 6),
        productId: prod.id,
        name: prod.name.vi,
        specLabel,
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
              <div style="font-weight:700;font-size:13.5px;">${item.name}</div>
              <div style="font-size:12px;color:var(--text-muted);">${item.specLabel} • ${item.cutNote}</div>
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

  function handleOrderSubmit(e) {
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
        ? `Nhận tại cửa hàng (${STORE_INFO.address})`
        : document.getElementById("chk-address").value.trim(),
      note: document.getElementById("chk-note").value.trim(),
      payment: document.getElementById("chk-payment").value,
      status: "new",
      items: JSON.parse(JSON.stringify(cart)),
      total: totalAmount
    };

    orders.unshift(newOrder);
    saveOrders();

    cart = [];
    saveCart();
    renderCart();
    renderManagerAll();

    const banner = document.getElementById("order-success-banner");
    if (banner) {
      document.getElementById("order-ok-code").textContent = `Mã đơn hàng: ${orderCode}`;
      document.getElementById("order-ok-summary").textContent =
        `Cảm ơn ${newOrder.customerName}! Tổng thanh toán ${formatVND(totalAmount)} (${newOrder.payment}). Emily Food đang chuẩn bị đơn hàng cho bạn.`;
      banner.classList.remove("hidden");
    }
    e.target.reset();
  }

  // =========================================================================
  // 5. CỔNG QUẢN LÝ ĐƠN HÀNG (KHÔNG KHO, KHÔNG THÊM/XÓA SP, KHÔNG CẤU HÌNH)
  // =========================================================================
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
    } else {
      mgrShell?.classList.add("hidden");
      storeParts.forEach((el) => el.classList.remove("hidden"));
      if (window.location.hash === "#/quan-ly") {
        history.replaceState(null, "", window.location.pathname);
      }
    }
  }

  function renderManagerAll() {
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

    listBox.innerHTML = filtered.map((ord) => `
      <div class="order-card-mgr">
        <div class="order-card-header">
          <div>
            <strong style="font-family:monospace;font-size:15px;">#${ord.id}</strong>
            <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${ord.createdAt}</span>
            <div style="font-size:13px;margin-top:4px;">
              <strong>${ord.customerName}</strong> • ${ord.customerPhone} • ${ord.address}
            </div>
            ${ord.note ? `<div style="font-size:12px;color:var(--accent-wine);margin-top:2px;">Ghi chú: ${ord.note}</div>` : ""}
          </div>
          <span class="order-status-badge ${ord.status}">${statusTextMap[ord.status] || ord.status}</span>
        </div>

        <div style="font-size:13px;display:flex;flex-direction:column;gap:4px;">
          ${ord.items.map((i) => `<div>• ${i.name} (${i.specLabel} — ${i.cutNote}) × ${i.qty} = <strong>${formatVND(i.unitPrice * i.qty)}</strong></div>`).join("")}
        </div>

        <div class="order-dispatch-bar">
          <div style="font-weight:800;color:var(--accent-wine);">Tổng: ${formatVND(ord.total)} (${ord.payment})</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-dispatch" data-action="print-butcher-slip" data-id="${ord.id}">🖨️ Phiếu đơn hàng</button>
            <button type="button" class="btn-dispatch" data-action="cycle-order-status" data-id="${ord.id}">↻ Chuyển trạng thái</button>
            <button type="button" class="btn-dispatch danger" data-action="cancel-order" data-id="${ord.id}">✕ Hủy đơn</button>
          </div>
        </div>
      </div>
    `).join("");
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
      state.isManagerLoggedIn = false;
      sessionStorage.removeItem("ef_mgr_auth");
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
      const flow = ["new", "preparing", "delivering", "completed"];
      const nextIdx = (flow.indexOf(ord.status) + 1) % flow.length;
      ord.status = flow[nextIdx];
      saveOrders();
      renderManagerAll();
    } else if (action === "cancel-order") {
      const ord = orders.find((o) => o.id === target.dataset.id);
      if (!ord) return;
      if (confirm(`Xác nhận hủy đơn hàng #${ord.id}?`)) {
        ord.status = "cancelled";
        saveOrders();
        renderManagerAll();
      }
    } else if (action === "print-butcher-slip") {
      const ord = orders.find((o) => o.id === target.dataset.id);
      const slipArea = document.getElementById("printable-slip-area");
      if (!ord || !slipArea) return;
      slipArea.textContent =
        `=== PHIẾU ĐƠN HÀNG EMILY FOOD ===\nMã đơn: #${ord.id} | ${ord.createdAt}\nKhách: ${ord.customerName} (${ord.customerPhone})\nGiao nhận: ${ord.address}\n-------------------------------\n` +
        ord.items.map((i) => `- ${i.name}\n  Quy cách: ${i.specLabel} x ${i.qty} | Sơ chế: ${i.cutNote}`).join("\n") +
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
      const pw = document.getElementById("mgr-login-password")?.value || "";
      if (pw === STORE_INFO.password) {
        state.isManagerLoggedIn = true;
        sessionStorage.setItem("ef_mgr_auth", "1");
        document.getElementById("mgr-auth-error")?.classList.add("hidden");
        document.getElementById("manager-auth-backdrop")?.classList.add("hidden");
        switchToManagerPortal(true);
      } else {
        document.getElementById("mgr-auth-error")?.classList.remove("hidden");
      }
    }
  });

  // =========================================================================
  // 7. KHỞI TẠO TRANG
  // =========================================================================
  renderCategories();
  renderProductsGrid();
  renderCart();

  if (window.location.hash === "#/quan-ly" && state.isManagerLoggedIn) {
    switchToManagerPortal(true);
  } else {
    switchToManagerPortal(false);
  }
})();
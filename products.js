/*
 * DANH SÁCH SẢN PHẨM CỐ ĐỊNH — EMILY FOOD
 * File này dùng chung cho:
 *   - Trình duyệt: <script src="products.js"> → window.EF_PRODUCTS
 *   - Máy chủ Node.js: require("../products.js") (máy chủ tự tính giá từ đây,
 *     không tin giá do trình duyệt gửi lên)
 * Muốn đổi giá / thêm sản phẩm: chỉ sửa ở file này.
 */
(function (root) {
  "use strict";

  const PRODUCTS = [
    // --- HẢI SẢN / SEAFOOD (11 sản phẩm) ---

    {
      id: "ef-sea-02",
      name: { vi: "Tôm đỏ Argentina 2kg", en: "Argentine Red Shrimp" },
      image: "image/Tôm đỏ Argentina 2kg.png",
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
      image: "image/Mang cá Hamachi Nhật.png",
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
      image: "image/Nõn tôm thẻ Cà Mau.png",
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
      image: "image/Lươn nướng 200g.png",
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
      image: "image/Cồi sò điệp baby.png",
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
      image: "image/Cồi sò điệp Nhật Sashimi.png",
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
      image: "image/Bào ngư Úc 8~10pcskg.png",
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
      image: "image/Bào ngư Nissi 10~12pcskg.png",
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
      image: "image/Hàu nguyên vỏ Sashimi 6~8 conkg.png",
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
      image: "image/Thăn ngoại bò Wagyu A5 Nhật.png",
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
      image: "image/Thăn ngoại bò Wagyu A3 Nhật.png",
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
      image: "image/Thăn lưng bò Úc Hokubee (tròn).png",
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
      image: "image/Thăn ngoại bò Úc Hokubee (oval).png",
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
      image: "image/Thịt bò Okini.png",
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
      image: "image/Dẻ sườn bò Mỹ không xương.png",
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
      image: "image/Lõi nạc vai bò Mỹ.png",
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
      image: "image/Ba chỉ bò Mỹ cuộn.png",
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
      image: "image/Sườn non bò Mỹ cắt nướng.png",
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

    // --- THỰC PHẨM CHAY / VEGETARIAN (6 sản phẩm) ---
    {
      id: "ef-veg-01",
      name: { vi: "Salad Rong biển trộn dầu mè Nhật (Hộp 2kg)", en: "Seasoned Seaweed Salad (2kg Box)" },
      image: "image/Salad Rong biển trộn dầu mè Nhật.png",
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
      image: "image/Salad Rong biển trộn dầu mè Nhật.png",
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
      image: "image/Đậu hũ chiên 60 miếng ~1kg.png",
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
      image: "image/Măng Menma J 1kg.png",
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
      image: "image/Gừng hồng 250g.png",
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
      image: "image/Đậu Nhật 400g.png",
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

    // --- READY TO COOK (9 sản phẩm) ---
    {
      id: "ef-rtc-01",
      name: { vi: "Đậu hũ cá phô mai 500g", en: "Cheese Fish Tofu" },
      image: "image/đậu hũ phô mai.png",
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
      image: "image/cá viên vị tôm hùm.png",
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
      image: "image/bánh tôm buger.png",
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
      image: "image/khoai tay chiên.png",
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
      image: "image/nước ép táo.png",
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
      image: "image/ramen.png",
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
      image: "image/mì kiều mạch.png",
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
      image: "image/thanh cua.png",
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
      image: "image/natto.png",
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
      image: "image/Gan ngỗng Pháp Rougié.png",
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
      image: "image/Gan ngỗng Pháp Rougié.png",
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
      image: "image/Sườn cừu non NewZealand cắt kiểu Pháp.png",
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
      image: "image/Nạc nọng heo Iberico Legado.png",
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
      image: "image/Sườn bẹ heo Iberico Legado.png",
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

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PRODUCTS;
  } else {
    root.EF_PRODUCTS = PRODUCTS;
  }
})(typeof window !== "undefined" ? window : globalThis);

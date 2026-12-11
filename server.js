/*
 * MÁY CHỦ EMILY FOOD — Node.js (không cần thư viện ngoài, không cần npm install)
 *
 * Chức năng:
 *   - Phục vụ trang web (index.html, script.js, style.css, products.js, image/)
 *   - API đặt hàng & quản lý đơn hàng, lưu vào server/data/orders.json
 *   - Đăng nhập quản lý: mật khẩu chỉ lưu dạng băm (scrypt) trong server/data/config.json
 *
 * Cách dùng:
 *   node server.js set-password <mật-khẩu-mới>   # đặt / đổi mật khẩu quản lý (chạy 1 lần)
 *   node server.js                               # chạy máy chủ (mặc định cổng 3000)
 *
 * Biến môi trường (tùy chọn):
 *   PORT=3000            Cổng lắng nghe
 *   HOST=0.0.0.0         Địa chỉ lắng nghe (đặt 127.0.0.1 nếu chạy sau nginx)
 *   COOKIE_SECURE=1      Bật khi trang chạy qua HTTPS (khuyến nghị khi đưa lên mạng)
 *   TRUST_PROXY=1        Bật khi chạy sau nginx/Caddy để lấy đúng IP khách
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PRODUCTS = require("../products.js");

// ---------------------------------------------------------------------------
// Cấu hình
// ---------------------------------------------------------------------------
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const COOKIE_SECURE = process.env.COOKIE_SECURE === "1";
const TRUST_PROXY = process.env.TRUST_PROXY === "1";

const SITE_ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CONFIG_FILE = path.join(DATA_DIR, "config.json");

const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // phiên đăng nhập 8 giờ
const LOGIN_MAX_FAILS = 5; // sai 5 lần...
const LOGIN_LOCK_MS = 15 * 60 * 1000; // ...thì khóa 15 phút
const ORDER_LIMIT_PER_HOUR = 20; // chống spam đơn từ 1 IP
const MAX_BODY_BYTES = 64 * 1024;

const PAYMENT_METHODS = ["COD (Tiền mặt khi nhận hàng)", "Chuyển khoản ngân hàng / QR"];
const STATUS_FLOW = ["new", "preparing", "delivering", "completed"];
const STORE_ADDRESS = "Số 18 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP.HCM";

// Chỉ những file này được phục vụ ra ngoài (thư mục server/ KHÔNG bao giờ lộ ra)
const PUBLIC_FILES = new Set(["index.html", "script.js", "style.css", "products.js"]);
const PUBLIC_DIRS = ["image"];
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

// ---------------------------------------------------------------------------
// Lưu trữ dữ liệu (file JSON, ghi an toàn qua file tạm rồi đổi tên)
// ---------------------------------------------------------------------------
function readJSONFile(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return fallback;
    throw e;
  }
}

function writeJSONFile(file, data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmp, file);
}

let orders = readJSONFile(ORDERS_FILE, []);
function saveOrders() {
  writeJSONFile(ORDERS_FILE, orders);
}

// ---------------------------------------------------------------------------
// Mật khẩu (scrypt + salt) & phiên đăng nhập
// ---------------------------------------------------------------------------
function hashPassword(password, saltHex) {
  const salt = saltHex ? Buffer.from(saltHex, "hex") : crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return { salt: salt.toString("hex"), hash: hash.toString("hex") };
}

function verifyPassword(password, config) {
  if (!config || !config.salt || !config.hash) return false;
  const { hash } = hashPassword(String(password), config.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(config.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const sessions = new Map(); // token -> hết hạn (ms)

function createSession() {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, Date.now() + SESSION_TTL_MS);
  return token;
}

function getSessionToken(req) {
  const cookie = req.headers.cookie || "";
  const match = cookie.match(/(?:^|;\s*)ef_session=([a-f0-9]{64})/);
  return match ? match[1] : null;
}

function isLoggedIn(req) {
  const token = getSessionToken(req);
  if (!token) return false;
  const exp = sessions.get(token);
  if (!exp) return false;
  if (exp < Date.now()) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function sessionCookie(token, maxAgeSec) {
  return [
    `ef_session=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSec}`,
    COOKIE_SECURE ? "Secure" : ""
  ].filter(Boolean).join("; ");
}

// Dọn phiên hết hạn & bộ đếm giới hạn định kỳ
const loginFails = new Map(); // ip -> { count, lockedUntil }
const orderCounts = new Map(); // ip -> { count, resetAt }
setInterval(() => {
  const now = Date.now();
  for (const [t, exp] of sessions) if (exp < now) sessions.delete(t);
  for (const [ip, v] of loginFails) if (v.lockedUntil < now) loginFails.delete(ip);
  for (const [ip, v] of orderCounts) if (v.resetAt < now) orderCounts.delete(ip);
}, 10 * 60 * 1000).unref();

function clientIP(req) {
  if (TRUST_PROXY && req.headers["x-forwarded-for"]) {
    return String(req.headers["x-forwarded-for"]).split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

// ---------------------------------------------------------------------------
// Tiện ích HTTP
// ---------------------------------------------------------------------------
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
};

function sendJSON(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Dữ liệu gửi lên quá lớn"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch (e) {
        reject(Object.assign(new Error("Dữ liệu JSON không hợp lệ"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

// Chống CSRF: yêu cầu thay đổi dữ liệu phải là JSON và (nếu có) Origin trùng máy chủ
function checkMutatingRequest(req) {
  const type = String(req.headers["content-type"] || "");
  if (!type.startsWith("application/json")) return false;
  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return false;
    } catch (e) {
      return false;
    }
  }
  return true;
}

function cleanText(value, maxLen) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLen);
}

// ---------------------------------------------------------------------------
// Xử lý đơn hàng
// ---------------------------------------------------------------------------
function buildOrder(body) {
  const errors = [];

  const customerName = cleanText(body.customerName, 100);
  const customerPhone = cleanText(body.customerPhone, 20);
  const deliveryMode = body.deliveryMode === "pickup" ? "pickup" : "express";
  const rawAddress = cleanText(body.address, 300);
  const note = cleanText(body.note, 500);
  const payment = PAYMENT_METHODS.includes(body.payment) ? body.payment : null;

  if (!customerName) errors.push("Thiếu họ tên");
  if (!/^[0-9+().\s-]{8,20}$/.test(customerPhone)) errors.push("Số điện thoại không hợp lệ");
  if (deliveryMode === "express" && !rawAddress) errors.push("Thiếu địa chỉ nhận hàng");
  if (!payment) errors.push("Phương thức thanh toán không hợp lệ");

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0 || rawItems.length > 50) errors.push("Giỏ hàng trống hoặc quá nhiều món");

  const items = [];
  for (const raw of rawItems.slice(0, 50)) {
    const prod = PRODUCTS.find((p) => p.id === raw?.productId);
    const qty = Number(raw?.qty);
    if (!prod) {
      errors.push("Có sản phẩm không tồn tại");
      continue;
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      errors.push(`Số lượng không hợp lệ: ${prod.name.vi}`);
      continue;
    }
    let factor = 1;
    if (prod.sellMode === "weight") {
      factor = Number(raw.weight) === 1 ? 1 : 0.5;
    }
    const unitPrice = Math.round(prod.price * factor); // GIÁ DO MÁY CHỦ TÍNH
    items.push({
      productId: prod.id,
      name: prod.name.vi,
      specLabel: prod.sellMode === "weight" ? (factor === 0.5 ? "Gói 500g" : "Gói 1 KG") : prod.packLabel,
      weight: factor,
      cutNote: cleanText(raw.cutNote, 100) || "Giữ nguyên tiêu chuẩn",
      butcherNote: cleanText(raw.butcherNote, 200),
      unitPrice,
      qty
    });
  }

  if (errors.length) return { errors };

  let id;
  do {
    const d = new Date();
    const ymd = `${String(d.getFullYear()).slice(-2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    id = `EF-${ymd}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  } while (orders.some((o) => o.id === id));

  return {
    order: {
      id,
      createdAt: new Date().toISOString(),
      customerName,
      customerPhone,
      deliveryMode,
      address: deliveryMode === "pickup" ? `Nhận tại cửa hàng (${STORE_ADDRESS})` : rawAddress,
      note,
      payment,
      status: "new",
      items,
      total: items.reduce((s, i) => s + i.unitPrice * i.qty, 0)
    }
  };
}

// ---------------------------------------------------------------------------
// Định tuyến API
// ---------------------------------------------------------------------------
async function handleAPI(req, res, pathname) {
  const method = req.method;

  // Kiểm tra máy chủ & trạng thái đăng nhập (trang web dùng để nhận biết có máy chủ)
  if (method === "GET" && pathname === "/api/session") {
    return sendJSON(res, 200, { backend: "emily-food", loggedIn: isLoggedIn(req) });
  }

  if (method !== "GET" && !checkMutatingRequest(req)) {
    return sendJSON(res, 403, { error: "Yêu cầu không hợp lệ" });
  }

  // Đăng nhập quản lý
  if (method === "POST" && pathname === "/api/login") {
    const ip = clientIP(req);
    const fail = loginFails.get(ip);
    if (fail && fail.count >= LOGIN_MAX_FAILS && fail.lockedUntil > Date.now()) {
      const minutes = Math.ceil((fail.lockedUntil - Date.now()) / 60000);
      return sendJSON(res, 429, { error: `Sai mật khẩu quá nhiều lần. Thử lại sau ${minutes} phút.` });
    }
    const body = await readBody(req);
    const config = readJSONFile(CONFIG_FILE, null);
    if (!verifyPassword(body.password, config)) {
      const cur = fail && fail.lockedUntil > Date.now() ? fail : { count: 0, lockedUntil: 0 };
      cur.count += 1;
      cur.lockedUntil = Date.now() + LOGIN_LOCK_MS;
      loginFails.set(ip, cur);
      return sendJSON(res, 401, { error: "Mật khẩu không chính xác!" });
    }
    loginFails.delete(ip);
    const token = createSession();
    return sendJSON(res, 200, { ok: true }, { "Set-Cookie": sessionCookie(token, SESSION_TTL_MS / 1000) });
  }

  if (method === "POST" && pathname === "/api/logout") {
    const token = getSessionToken(req);
    if (token) sessions.delete(token);
    return sendJSON(res, 200, { ok: true }, { "Set-Cookie": sessionCookie("", 0) });
  }

  // Khách đặt hàng (không cần đăng nhập)
  if (method === "POST" && pathname === "/api/orders") {
    const ip = clientIP(req);
    const now = Date.now();
    const counter = orderCounts.get(ip);
    if (counter && counter.resetAt > now && counter.count >= ORDER_LIMIT_PER_HOUR) {
      return sendJSON(res, 429, { error: "Bạn đặt quá nhiều đơn. Vui lòng thử lại sau hoặc gọi hotline." });
    }
    const body = await readBody(req);
    const { order, errors } = buildOrder(body);
    if (errors) return sendJSON(res, 400, { error: errors.join(". ") });

    orders.unshift(order);
    saveOrders();
    if (!counter || counter.resetAt <= now) {
      orderCounts.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    } else {
      counter.count += 1;
    }
    console.log(`[ĐƠN MỚI] ${order.id} — ${order.customerName} — ${order.total.toLocaleString("vi-VN")} ₫`);
    return sendJSON(res, 201, { order });
  }

  // ----- Từ đây trở xuống: chỉ quản lý đã đăng nhập -----
  if (!isLoggedIn(req)) {
    return sendJSON(res, 401, { error: "Chưa đăng nhập" });
  }

  if (method === "GET" && pathname === "/api/orders") {
    return sendJSON(res, 200, { orders });
  }

  const match = pathname.match(/^\/api\/orders\/([A-Za-z0-9-]{1,40})$/);
  if (method === "PATCH" && match) {
    const ord = orders.find((o) => o.id === match[1]);
    if (!ord) return sendJSON(res, 404, { error: "Không tìm thấy đơn hàng" });

    const body = await readBody(req);
    const curIdx = STATUS_FLOW.indexOf(ord.status);
    const isClosed = ord.status === "cancelled" || ord.status === "completed";

    if (body.action === "advance") {
      if (isClosed || curIdx === -1) return sendJSON(res, 409, { error: "Đơn này đã đóng, không thể chuyển trạng thái." });
      ord.status = STATUS_FLOW[curIdx + 1];
    } else if (body.action === "cancel") {
      if (isClosed) return sendJSON(res, 409, { error: "Đơn này đã đóng, không thể hủy." });
      ord.status = "cancelled";
    } else {
      return sendJSON(res, 400, { error: "Hành động không hợp lệ" });
    }
    ord.updatedAt = new Date().toISOString();
    saveOrders();
    return sendJSON(res, 200, { order: ord });
  }

  return sendJSON(res, 404, { error: "Không tìm thấy" });
}

// ---------------------------------------------------------------------------
// Phục vụ file tĩnh (chỉ các file trong danh sách cho phép)
// ---------------------------------------------------------------------------
function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, SECURITY_HEADERS);
    return res.end();
  }

  let rel;
  try {
    rel = decodeURIComponent(pathname).replace(/^\/+/, "");
  } catch (e) {
    res.writeHead(400, SECURITY_HEADERS);
    return res.end();
  }
  if (rel === "") rel = "index.html";

  const parts = rel.split("/");
  const allowed =
    (parts.length === 1 && PUBLIC_FILES.has(rel)) ||
    (parts.length === 2 && PUBLIC_DIRS.includes(parts[0]) && parts[1] && !parts[1].startsWith("."));
  const filePath = path.resolve(SITE_ROOT, rel);
  const ext = path.extname(filePath).toLowerCase();

  if (!allowed || !filePath.startsWith(SITE_ROOT + path.sep) || !MIME[ext]) {
    res.writeHead(404, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
    return res.end("404 - Không tìm thấy");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404 - Không tìm thấy");
    }
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": MIME[ext],
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

// ---------------------------------------------------------------------------
// Khởi động
// ---------------------------------------------------------------------------
function startServer() {
  if (!readJSONFile(CONFIG_FILE, null)) {
    console.error("Chưa đặt mật khẩu quản lý. Chạy trước:\n  node server.js set-password <mật-khẩu>");
    process.exit(1);
  }

  const server = http.createServer(async (req, res) => {
    let pathname;
    try {
      pathname = new URL(req.url, "http://localhost").pathname;
    } catch (e) {
      res.writeHead(400);
      return res.end();
    }

    try {
      if (pathname.startsWith("/api/")) {
        await handleAPI(req, res, pathname);
      } else {
        serveStatic(req, res, pathname);
      }
    } catch (err) {
      const status = err.status || 500;
      if (status === 500) console.error(err);
      if (!res.headersSent) sendJSON(res, status, { error: status === 500 ? "Lỗi máy chủ" : err.message });
    }
  });

  server.listen(PORT, HOST, () => {
    console.log(`Emily Food đang chạy tại http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}`);
    console.log(`Đơn hàng lưu tại: ${ORDERS_FILE}`);
  });
}

function setPasswordCLI(password) {
  if (!password || password.length < 8) {
    console.error("Mật khẩu phải có ít nhất 8 ký tự.");
    process.exit(1);
  }
  writeJSONFile(CONFIG_FILE, hashPassword(password));
  console.log("Đã lưu mật khẩu quản lý (dạng băm) vào", CONFIG_FILE);
  console.log("Nếu máy chủ đang chạy, hãy khởi động lại để đăng xuất các phiên cũ.");
}

if (require.main === module) {
  const [cmd, arg] = process.argv.slice(2);
  if (cmd === "set-password") {
    setPasswordCLI(arg);
  } else {
    startServer();
  }
}

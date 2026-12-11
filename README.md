# Máy chủ Emily Food (Node.js)

Máy chủ này vừa phục vụ trang web, vừa nhận đơn hàng và lưu đơn cho trang quản lý.
Không cần `npm install` vì chỉ dùng các module có sẵn của Node.js.

## 1. Cài đặt

Cài **Node.js 18 trở lên** từ https://nodejs.org (chọn bản LTS).

## 2. Đặt mật khẩu quản lý (làm 1 lần)

```bash
cd server
node server.js set-password "MatKhauCuaBan123"
```

- Mật khẩu phải có ít nhất 8 ký tự.
- Mật khẩu được lưu ở dạng băm (scrypt) trong `server/data/config.json`, không lưu dạng chữ thường.
- Muốn đổi mật khẩu: chạy lại lệnh trên, rồi khởi động lại máy chủ.

## 3. Chạy máy chủ

```bash
cd server
node server.js
```

Mở trình duyệt vào http://localhost:3000. Khi trang được mở qua máy chủ, nó tự chuyển sang dùng máy chủ.
Nếu mở thẳng file `index.html` thì trang chạy **chế độ demo**: đơn chỉ lưu trên trình duyệt đó, mật khẩu demo là `admin123`.

Biến môi trường (tùy chọn):

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `3000` | Cổng máy chủ |
| `HOST` | `0.0.0.0` | Đặt `127.0.0.1` khi chạy sau nginx |
| `COOKIE_SECURE` | tắt | Đặt `1` khi trang chạy qua HTTPS |
| `TRUST_PROXY` | tắt | Đặt `1` khi chạy sau nginx hoặc Caddy |

## 4. Đưa lên máy chủ cá nhân (Linux)

**Bắt buộc dùng HTTPS** khi đưa lên mạng. Nếu không, mật khẩu và thông tin khách bị gửi đi dạng chữ thường.
Cách đơn giản nhất là dùng Caddy, vì nó tự lấy chứng chỉ HTTPS miễn phí.

`/etc/caddy/Caddyfile`:

```
emilyfood.vn {
    reverse_proxy 127.0.0.1:3000
}
```

Chạy Node như một dịch vụ để máy chủ tự bật lại khi khởi động máy. Ví dụ dùng systemd, file `/etc/systemd/system/emilyfood.service`:

```ini
[Unit]
Description=Emily Food
After=network.target

[Service]
WorkingDirectory=/opt/emilyfood/server
ExecStart=/usr/bin/node server.js
Environment=HOST=127.0.0.1 PORT=3000 COOKIE_SECURE=1 TRUST_PROXY=1
Restart=always
User=emilyfood

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now emilyfood
```

## 5. Dữ liệu và sao lưu

- Đơn hàng: `server/data/orders.json`
- Mật khẩu đã băm: `server/data/config.json`

Hãy **sao lưu thư mục `server/data/` định kỳ**. Thư mục này đã được đưa vào `.gitignore`.

## API

| Phương thức | Đường dẫn | Cần đăng nhập | Mô tả |
|---|---|---|---|
| GET | `/api/session` | Không | Kiểm tra máy chủ và trạng thái đăng nhập |
| POST | `/api/orders` | Không | Khách đặt hàng. Máy chủ tự tính giá từ `products.js` |
| POST | `/api/login` | Không | Đăng nhập. Sai 5 lần thì bị khóa 15 phút |
| POST | `/api/logout` | Không | Đăng xuất |
| GET | `/api/orders` | Có | Danh sách đơn |
| PATCH | `/api/orders/:id` | Có | `{"action":"advance"}` hoặc `{"action":"cancel"}` |

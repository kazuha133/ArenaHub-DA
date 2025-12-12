# 🚀 Hướng dẫn Deployment ArenaHub

## 📋 Bước 1: Chuẩn bị GitHub Repository

Bạn đã có repository `ArenaHub-DA` trên GitHub. Repository này có 2 branches:
- `gh-pages` - Dùng cho frontend (GitHub Pages)
- `main` - Có thể dùng cho backend (optional)

## 🔧 Bước 2: Deploy Backend lên Railway

### 2.1 Đăng ký Railway
1. Truy cập [railway.app](https://railway.app)
2. Đăng nhập bằng GitHub account
3. Tạo project mới (New Project)

### 2.2 Deploy từ GitHub
1. Chọn "Deploy from GitHub"
2. Select repository: `ArenaHub-DA`
3. Railway sẽ tự detect Node.js project từ `Procfile`

### 2.3 Cấu hình Environment Variables
Sau khi deploy, vào "Variables" và thêm:

```
PORT=4000
JWT_SECRET=your_random_secret_key_here_make_it_long_and_unique
NODE_ENV=production
```

Ví dụ JWT_SECRET:
```
supersecret_arenahub_2025_xyz123abc456def789ghi
```

### 2.4 Kiểm tra Deployment
- Vào "Deployments" tab
- Chờ deploy hoàn thành (xanh ✅)
- Railway sẽ cấp domain: `https://xxxxx.railway.app`

## 🌐 Bước 3: Cập nhật Frontend Config

Sau khi Railway cấp domain (ví dụ: `https://arenahub-api.railway.app`):

1. Mở file `frontend/config.js`
2. Cập nhật URL:

```javascript
window.API_BASE = 'https://arenahub-api.railway.app';
```

3. Commit và push:
```bash
git add frontend/config.js
git commit -m "deployment: update API base URL to railway"
git push origin gh-pages
```

## 📱 Bước 4: Deploy Frontend lên GitHub Pages

GitHub Pages sẽ tự deploy từ `gh-pages` branch:

1. Vào Settings của repository
2. Tìm "GitHub Pages" section
3. Source: `Deploy from a branch`
4. Branch: `gh-pages` / `root`
5. Click "Save"

Website sẽ accessible tại:
```
https://kazuha133.github.io/ArenaHub-DA/
```

## ✅ Bước 5: Test Toàn bộ Hệ thống

### Login Credentials
- **Admin**: admin / adminpass
- **Coach**: coach / coachpass  
- **Player**: player / playerpass

### Test Các Tính năng

#### Trang Chủ (index.html)
- [ ] Hiển thị số lượng đội, người chơi, kết quả
- [ ] Hiển thị kết quả gần nhất

#### Đăng nhập (login.html)
- [ ] Đăng nhập thành công
- [ ] Redirect về trang chủ
- [ ] Token lưu vào localStorage

#### Đội Tuyển (team.html)
- [ ] Hiển thị danh sách đội (public)
- [ ] Coach/Admin thấy nút "Tạo đội"
- [ ] Tạo đội mới thành công
- [ ] Chỉnh sửa đội thành công
- [ ] Xoá đội thành công

#### Lịch Tập (schedule.html)
- [ ] Yêu cầu đăng nhập
- [ ] Hiển thị danh sách lịch
- [ ] Coach/Admin tạo lịch
- [ ] Chỉnh sửa lịch
- [ ] Xoá lịch

#### Kết Quả (results.html)
- [ ] Hiển thị danh sách kết quả
- [ ] Coach/Admin thêm kết quả
- [ ] Chỉnh sửa kết quả
- [ ] Xoá kết quả

#### Tài Khoản (accounts.html)
- [ ] Chỉ Admin mới vào được
- [ ] Hiển thị danh sách user
- [ ] Tạo user mới
- [ ] Chỉnh sửa user
- [ ] Xoá user

#### Phân Quyền
- [ ] Player thấy "Tài khoản" mục ẩn
- [ ] Coach không thấy "Tài khoản" link
- [ ] Admin thấy "Tài khoản" link

## 🔐 Bước 6: Bảo Mật (Optional)

### Thay đổi mật khẩu Admin mặc định
1. Đăng nhập với admin/adminpass
2. Vào "Tài khoản" tab
3. Chọn Admin user, chỉnh sửa mật khẩu
4. Lưu thay đổi

### Cập nhật JWT Secret
Nếu trong phát triển dùng secret yếu, hãy:
1. Tạo JWT_SECRET mạnh (32+ characters)
2. Update trên Railway environment variables
3. Deploy lại backend

## 📊 Bước 7: Monitor

### Railway Dashboard
- Kiểm tra Logs
- Monitor CPU, Memory usage
- Kiểm tra Failed Deployments

### Frontend Performance
- Kiểm tra Network requests trong DevTools
- Kiểm tra Console errors
- Test trên mobile

## 🐛 Troubleshooting

### "Cannot reach API"
- Kiểm tra Railway deployment status (phải xanh ✅)
- Kiểm tra CORS settings trong backend (đã bật)
- Kiểm tra config.js API_BASE URL đúng

### Login không hoạt động
- Kiểm tra /api/auth/login response
- Kiểm tra localStorage (F12 > Application > Storage)
- Check JWT Token valid

### Database errors
- Railway tự handle database (SQLite stored on disk)
- Kiểm tra logs: `Railway > Deployments > View logs`

## 📝 Notes

- SQLite database được lưu tại `/data/arenahub.db` trên Railway
- Mỗi deployment mới sẽ reset database (nếu không persist)
- Nên backup database định kỳ

## ✨ Hoàn thành!

Sau khi hoàn tất tất cả bước, hệ thống của bạn đã:
- ✅ Frontend deploy lên GitHub Pages
- ✅ Backend deploy lên Railway
- ✅ Connected với nhau
- ✅ Ready for production

Truy cập: `https://kazuha133.github.io/ArenaHub-DA/`

# ArenaHub - Hệ thống Quản lý Đội Tuyển Esports

## 📋 Mô tả
ArenaHub là một hệ thống quản lý đội tuyển esports toàn diện, cho phép admin, coach, và player quản lý tài khoản, đội tuyển, lịch tập, và kết quả thi đấu.

## 🎯 Tính năng
- **Quản lý tài khoản**: Admin quản lý user (admin, coach, player)
- **Quản lý đội tuyển**: Tạo, chỉnh sửa, xoá đội (coach/admin)
- **Quản lý lịch tập**: Lên lịch tập và thi đấu (coach/admin)
- **Quản lý kết quả**: Ghi nhận kết quả trận đấu (coach/admin)
- **Phân quyền**: 3 cấp độ (admin, coach, player)
- **Xác thực**: JWT token-based authentication

## 🛠 Tech Stack
- **Backend**: Node.js + Express + SQLite3
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Database**: SQLite
- **Authentication**: JWT + bcrypt

## 📦 Cài đặt Local

### Backend
```bash
cd backend
npm install
node seed.js  # Khởi tạo database với test accounts
npm start     # Chạy server (port 4000)
```

### Frontend
```bash
cd frontend
node server.js  # Hoặc sử dụng live server khác (port 8000)
```

### Test Accounts
- **Admin**: admin / adminpass
- **Coach**: coach / coachpass
- **Player**: player / playerpass

## 🚀 Deployment

### Railway (Backend)

1. Đăng ký tại [railway.app](https://railway.app)
2. Tạo project mới
3. Connect GitHub repo (ArenaHub-DA)
4. Railway sẽ tự detect `Procfile` và deploy

**Environment Variables**:
```
PORT=4000
JWT_SECRET=your_secret_key_here
NODE_ENV=production
```

### GitHub Pages (Frontend)

1. Update `config.js` với Railway API URL:
```javascript
window.API_BASE = 'https://your-railway-app.railway.app';
```

2. Push code lên GitHub:
```bash
git add frontend/
git commit -m "deploy: update API base URL"
git push origin gh-pages
```

3. Website sẽ accessible tại: `https://kazuha133.github.io/ArenaHub-DA/`

## 📚 API Documentation

### Auth Routes
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Users Routes (Admin only)
- `GET /api/users` - Danh sách user
- `POST /api/users` - Tạo user
- `PUT /api/users/:id` - Cập nhật user
- `DELETE /api/users/:id` - Xoá user

### Teams Routes
- `GET /api/teams` - Danh sách đội (public)
- `POST /api/teams` - Tạo đội (coach/admin)
- `PUT /api/teams/:id` - Cập nhật đội (coach/admin)
- `DELETE /api/teams/:id` - Xoá đội (admin)

### Schedules Routes
- `GET /api/schedules` - Danh sách lịch
- `POST /api/schedules` - Tạo lịch (coach/admin)
- `PUT /api/schedules/:id` - Cập nhật lịch (coach/admin)
- `DELETE /api/schedules/:id` - Xoá lịch (coach/admin)

### Results Routes
- `GET /api/results` - Danh sách kết quả
- `POST /api/results` - Tạo kết quả (coach/admin)
- `PUT /api/results/:id` - Cập nhật kết quả (coach/admin)
- `DELETE /api/results/:id` - Xoá kết quả (coach/admin)

## 📱 Giao diện
- Responsive design (mobile-friendly)
- Dark theme
- Inspiration từ Battlefy.com

## 👥 Phân quyền

| Chức năng | Admin | Coach | Player |
|-----------|-------|-------|--------|
| Quản lý tài khoản | ✅ | ❌ | ❌ |
| Quản lý đội | ✅ | ✅ | ❌ |
| Quản lý lịch | ✅ | ✅ | ❌ |
| Quản lý kết quả | ✅ | ✅ | ❌ |
| Xem thông tin | ✅ | ✅ | ✅ |

## 📝 License
MIT

## 👨‍💻 Author
Kazuha (ArenaHub-DA)

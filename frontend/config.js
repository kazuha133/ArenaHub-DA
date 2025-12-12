// Cấu hình API base URL
// Local development: http://localhost:4000
// Production (Railway): https://your-railway-app.railway.app

window.API_BASE = (function() {
  // Kiểm tra nếu đang chạy trên localhost
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:4000';
  }
  
  // Sử dụng Railway API (cần update URL này)
  // Hãy thay 'your-railway-app' bằng tên app trên Railway
  return 'https://arenahub-api.railway.app';
})();

console.log('API Base URL:', window.API_BASE);

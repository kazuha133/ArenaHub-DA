async function login() {
  const username = document.getElementById('username') ? document.getElementById('username').value.trim() : '';
  const password = document.getElementById('password') ? document.getElementById('password').value : '';

  if (!username || !password) {
    alert('Vui lòng nhập tên đăng nhập và mật khẩu');
    return;
  }

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'Đăng nhập thất bại');
      return;
    }
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    window.location.href = 'index.html';
  } catch (e) {
    console.error(e);
    alert('Lỗi kết nối tới server');
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

async function fetchMe() {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const res = await fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + token } });
    const data = await res.json();
    return data.user || null;
  } catch (e) {
    return null;
  }
}

function requireLoginForSchedule() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
  }
}

async function applyRoleUI() {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  const adminLink = document.getElementById('adminAccounts');
  const loginLink = document.getElementById('navLogin');
  const logoutLink = document.getElementById('navLogout');
  const navSchedule = document.getElementById('navSchedule');

  const mobileAdmin = document.getElementById('mobileAdminAccounts');
  const mobileLogin = document.getElementById('mobileNavLogin');
  const mobileLogout = document.getElementById('mobileNavLogout');
  const mobileSchedule = document.getElementById('mobileNavSchedule');

  if (adminLink) adminLink.classList.add('hidden');
  if (logoutLink) logoutLink.classList.add('hidden');
  if (loginLink) loginLink.classList.remove('hidden');
  if (navSchedule) navSchedule.classList.add('hidden');

  if (mobileAdmin) mobileAdmin.classList.add('hidden');
  if (mobileLogout) mobileLogout.classList.add('hidden');
  if (mobileLogin) mobileLogin.classList.remove('hidden');
  if (mobileSchedule) mobileSchedule.classList.add('hidden');

  if (token && user) {
    if (loginLink) loginLink.classList.add('hidden');
    if (logoutLink) logoutLink.classList.remove('hidden');
    if (mobileLogin) mobileLogin.classList.add('hidden');
    if (mobileLogout) mobileLogout.classList.remove('hidden');

    if (navSchedule) navSchedule.classList.remove('hidden');
    if (mobileSchedule) mobileSchedule.classList.remove('hidden');

    if (user.role === 'admin') {
      if (adminLink) adminLink.classList.remove('hidden');
      if (mobileAdmin) mobileAdmin.classList.remove('hidden');
    }
  }
}

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

document.addEventListener('DOMContentLoaded', () => {
  const hb = document.querySelector('.hamburger');
  const mobile = document.getElementById('mobileNav');
  if (hb && mobile) {
    hb.addEventListener('click', () => {
      const expanded = hb.getAttribute('aria-expanded') === 'true';
      hb.setAttribute('aria-expanded', String(!expanded));
      mobile.classList.toggle('hidden');
    });
  }

  applyRoleUI();

  if (window.location.pathname.endsWith('schedule.html') || window.location.href.includes('/schedule.html')) {
    const token = localStorage.getItem('token');
    if (!token) {
    }
  }
});

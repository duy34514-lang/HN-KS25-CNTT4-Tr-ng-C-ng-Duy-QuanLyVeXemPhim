users = [
    {
    id: 1,
    fullName: "Admin Chính",
    email: "LQTuan@rikkei.edu.vn",
    password: "Admin123456",
    role: "admin",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: true,
    member: false
  },
  {
    id: 2,
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    password: "Matkhau123",
    role: "user",
    createdAt: "2026-03-01T12:26:21.617Z",
    isActive: true,
    member: false
  },
  {
    id: 3,
    fullName: "Trần Thị B",
    email: "tranthib@example.com",
    password: "12345678",
    role: "user",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: false,
    member: false
  },
  {
    id: 4,
    fullName: "Trương Công Duy",
    email: "duy34514@gmail.com",
    password: "123",
    role: "admin",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: true,
    member: false
  }
]
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(users));
}
//ẩn hiện mật khẩu
let passwordInput = document.getElementById("password");
let toggle = document.getElementById("togglePassword");
toggle.onclick = () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";//hiện mật khẩu
    toggle.className = "fa-solid fa-eye-slash";//<i class="fa-solid fa-eye-slash"></i> 
  } else {
    passwordInput.type = "password"; // ẩn lại
    toggle.className = "far fa-eye";
  }
};

// toást 
// tạo container nếu chưa có
const getToastContainer = () => {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.style.position = "fixed";
    container.style.top = "20px";
    container.style.right = "20px";
    container.style.zIndex = "9999";
    document.body.appendChild(container);
  }
  return container;
}
// hàm hiển thị toast
const showToast = (title, message, type = "error") => {
  const container = getToastContainer();
  if (container.children.length > 0) {
    return;
  }
  const toast = document.createElement("div");
  toast.className = "toast-custom";
  toast.style.borderLeft = type === "error" ? "4px solid red" : "4px solid green";
  toast.innerHTML = `
    <div class="toast-icon">
      ${type === "error" ? '<img src="../assets/cancel.png" alt="">' : '<img src="../assets/Icon.png" alt="">'}
    </div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <div class="toast-close">&times</div>
  `;

  container.appendChild(toast);

  // đóng khi click
  toast.querySelector(".toast-close").onclick = () => {
    toast.remove();
  };
  // tự mất
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
let form = document.getElementById("loginForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let valiEmail = document.getElementById("valiEmail");
  let valiPassword = document.getElementById("valiPassword");

  // reset lỗi
  valiEmail.style.display = "none";
  valiPassword.style.display = "none";

  let isValid = true;

  // validate
  if (!email) {
    valiEmail.innerText = "Email không được để trống";
    valiEmail.style.display = "block";
    isValid = false;
  }

  if (!password) {
    valiPassword.innerText = "Mật khẩu không được để trống";
    valiPassword.style.display = "block";
    isValid = false;
  }

  if (!isValid) return;

  // kiểm tra user
  let result = users.find((u) => u.email === email);

  if (!result) {
    valiEmail.innerText = "Email không tồn tại";
    valiEmail.style.display = "block";
    return;
  }

  if (result.password !== password) {
    valiPassword.innerText = "Mật khẩu không đúng";
    valiPassword.style.display = "block";
    return;
  }

  if (!result.isActive) {
    valiEmail.innerText = "Tài khoản bị khóa";
    valiEmail.style.display = "block";
    return;
  }

  // thành công
  showToast("Đăng nhập thành công", "", "success");

  localStorage.setItem("currentUser", JSON.stringify(result));

  if (result.role === "admin") {
    setTimeout(() => {
      window.location.href = "./admin-quanlyphim.html";
    }, 1500);
  } else {
    setTimeout(() => {
      window.location.href = "./index.html";
    }, 1500);
  }
});

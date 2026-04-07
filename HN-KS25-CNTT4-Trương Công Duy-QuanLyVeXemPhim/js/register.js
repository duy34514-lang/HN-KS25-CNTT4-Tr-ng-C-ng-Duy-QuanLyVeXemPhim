let users = JSON.parse(localStorage.getItem('users')) || [];
//ẩn hiện mật khẩu
let passwordInput = document.querySelector(".password");
let toggle = document.querySelector(".togglePassword");
toggle.onclick = () => {
  if (passwordInput.type === "password") {
      passwordInput.type = "text";//hiện mật khẩu
        toggle.classList.add("fa-solid");//<i class="fa-solid fa-eye-slash"></i>
        toggle.classList.remove('far');
  } else {
      passwordInput.type = "password"; // ẩn lại
        toggle.classList.add("far");
        toggle.classList.remove('fa-solid');
  }
};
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
  let container = getToastContainer();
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

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let checkPassword = document.getElementById("check-passworf").value.trim();
  let name = document.getElementById("name").value.trim();
  let checked = document.getElementById("checked").checked;

  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // ===== lấy element lỗi =====
  let valiName = document.getElementById("valiDateName");
  let valiEmail = document.getElementById("valiEmail");
  let valiPassword = document.getElementById("valiPassword");
  let valiCheckPassword = document.getElementById("valiCheckPassword");
  let valiChecked = document.getElementById("valiChecked");

  // ===== reset lỗi =====
  [valiName, valiEmail, valiPassword, valiCheckPassword, valiChecked].forEach(e => {
    e.style.display = "none";
  });

  let isValid = true;

  // ===== NAME =====
  if (!name) {
    valiName.innerText = "Tên không được để trống";
    valiName.style.display = "block";
    isValid = false;
  } else if (name.length < 2) {
    valiName.innerText = "Tên phải ít nhất 2 ký tự";
    valiName.style.display = "block";
    isValid = false;
  } else if (name.length > 50) {
    valiName.innerText = "Tên tối đa 50 ký tự";
    valiName.style.display = "block";
    isValid = false;
  }

  // ===== EMAIL =====
  if (!email) {
    valiEmail.innerText = "Email không được để trống";
    valiEmail.style.display = "block";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    valiEmail.innerText = "Email không đúng định dạng";
    valiEmail.style.display = "block";
    isValid = false;
  } else if (users.some((e) => e.email === email)) { // FIX BUG
    valiEmail.innerText = "Email đã tồn tại";
    valiEmail.style.display = "block";
    isValid = false;
  }

  // ===== PASSWORD =====
  if (!password) {
    valiPassword.innerText = "Mật khẩu không được để trống";
    valiPassword.style.display = "block";
    isValid = false;
  } else if (!passwordRegex.test(password)) {
    valiPassword.innerText = "Ít nhất 8 ký tự, có hoa, thường, số, ký tự đặc biệt";
    valiPassword.style.display = "block";
    isValid = false;
  }

  // ===== CONFIRM PASSWORD =====
  if (!checkPassword) {
    valiCheckPassword.innerText = "Vui lòng nhập lại mật khẩu";
    valiCheckPassword.style.display = "block";
    isValid = false;
  } else if (checkPassword !== password) {
    valiCheckPassword.innerText = "Mật khẩu không khớp";
    valiCheckPassword.style.display = "block";
    isValid = false;
  }

  // ===== CHECKBOX =====
  if (!checked) {
    valiChecked.innerText = "Bạn phải đồng ý điều khoản";
    valiChecked.style.display = "block";
    isValid = false;
  }

  // ===== SUCCESS =====
  if (isValid) {
    users.push({
      id: `${name[0]}${Date.now()}`,
      fullName: name,
      email: email,
      password: password,
      role: "user",
      createdAt: new Date().toISOString(),
      isActive: true
    });

    localStorage.setItem("users", JSON.stringify(users));

    showToast("Đăng ký thành công", "", "success");

    setTimeout(() => {
      window.location.href = "./login.html";
    }, 1500);
  }
});
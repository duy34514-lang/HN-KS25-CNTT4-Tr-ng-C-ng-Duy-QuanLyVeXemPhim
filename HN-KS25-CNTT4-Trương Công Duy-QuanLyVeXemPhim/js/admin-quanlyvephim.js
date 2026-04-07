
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

// ====== LOGOUT / CONFIRM ======
let deleteId = null;
const convertVND = (x) => {
    x = x.toLocaleString('vi', { style: 'currency', currency: 'VND' });
    return x;
}
console.log(convertVND(20000000));

const out = () => {
    deleteId = null;
    document.querySelector("#logout h3").innerText = "Đăng Xuất";
    document.querySelector("#logout p").innerText = "Bạn có chắc chắn muốn rời khỏi phiên đăng nhập này không?";
    document.getElementById("customConfirm").style.display = "block";
};

document.getElementById("btnCancel").onclick = () => {
    deleteId = null;
    document.getElementById("customConfirm").style.display = "none";
};

document.getElementById("btnConfirm").onclick = () => {
    // DELETE
    if (deleteId !== null) {
        let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

        tickets = tickets.filter(t => t.id != deleteId);

        localStorage.setItem('tickets', JSON.stringify(tickets));

        deleteId = null;
        document.getElementById("customConfirm").style.display = "none";

        renderTickets();
        showToast('Thông báo', 'xóa thành công', 'assets');
        return;
    }

    // LOGOUT
    localStorage.removeItem("currentUser");
    window.location.href = "./index.html";
};

// ====== BIẾN ======
let itemPage = 5;
let flagEditTicket = -1;
let flagFilter = false;
const notPayment = () => {
    flagFilter = true;
    localStorage.setItem('currentPage', 1);
    renderTickets();
};
const allve = () => {
    flagFilter = false;
    localStorage.setItem('currentPage', 1);
    renderTickets();
};
// ====== RENDER ======
const renderTickets = () => {
    let all = JSON.parse(localStorage.getItem('tickets')) || [];
    let allTicket = [...all];
    let keyword = localStorage.getItem('keyword') || "";

    // ===== THỐNG KÊ =====
    document.getElementById('totalTickets').innerText = all.length;

    let totalRevenue = all
        .filter(t => t.paymentStatus)
        .reduce((sum, t) => sum + t.totalAmount, 0);

    let totalNotRevenue = all.filter(t => !t.paymentStatus).length;

    document.getElementById('totalRevenue').innerText = convertVND(totalRevenue);
    document.getElementById('totalNotRevenue').innerText = totalNotRevenue;

    // ===== SEARCH =====
    if (keyword) {
        allTicket = allTicket.filter(t =>t.customerName.toLowerCase().includes(keyword.toLowerCase()) ||t.ticketCode.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    if (flagFilter) {
        allTicket = allTicket.filter(t => !t.paymentStatus);
    }
    let curentPage = +localStorage.getItem('currentPage') || 1;
    let totalPage = Math.ceil(allTicket.length / itemPage) || 1;

    localStorage.setItem('totalPage', totalPage);

    if (curentPage > totalPage) curentPage = totalPage;

    let start = (curentPage - 1) * itemPage;
    let end = start + itemPage;

    let tickets = allTicket.slice(start, end);

    // ===== RENDER TABLE =====
    let html = tickets.map(e => `
        <tr>
            <td class="code">#VE-${e.id}</td>
            <td><strong>${e.customerName}</strong></td>
            <td>${e.movieTitle}</td>
            <td>${e.showTime}<br><small>${e.showDate}</small></td>
            <td><span class="seat-tag">${e.seats.join(', ')}</span></td>
            <td>${e.totalAmount.toLocaleString()} đ</td>
            <td>
                <span class="status ${e.paymentStatus ? 'paid' : 'not-paid'}">
                    ${e.paymentStatus ? 'đã thanh toán' : 'chưa tính tiền'}
                </span>
            </td>
            <td class="actions">
                <i class="fas fa-edit" onclick="editTicket(${e.id})"></i>
                <i class="fas fa-times-circle" onclick="deleteTicket(${e.id})"></i>
            </td>
        </tr>
    `);

    document.getElementById('tableTicket').innerHTML = html.join('');
    document.getElementById('current-page').innerText = curentPage;
    document.getElementById('total-page').innerText = totalPage;
    document.getElementById('email-admin').innerText = `${JSON.parse(localStorage.getItem('currentUser')).email}`;
};

renderTickets();
// ====== PAGINATION ======
const nextPage = () => {
    let curentPage = +localStorage.getItem('currentPage') || 1;
    let totalPage = +localStorage.getItem('totalPage') || 1;

    if (curentPage >= totalPage) return;

    curentPage++;
    localStorage.setItem('currentPage', curentPage);

    renderTickets();
};

const lastPage = () => {
    let curentPage = +localStorage.getItem('currentPage') || 1;

    if (curentPage <= 1) return;

    curentPage--;
    localStorage.setItem('currentPage', curentPage);

    renderTickets();
};

// ====== MODAL ======
const modal = document.getElementById('modalAddTicket');
const btnAdd = document.querySelector('.btn-add');

btnAdd.onclick = () => {
    modal.style.display = 'flex';
    flagEditTicket = -1;
    loadMovies();
};

// đóng modal + reset
const closeModal = () => {
    modal.style.display = 'none';
    document.getElementById('modalAddTicket').reset();
};

// ====== LOAD MOVIES ======
const loadMovies = () => {
    let movies = JSON.parse(localStorage.getItem('movies')) || [];

    let list = movies.filter(m => m.status == 1);

    let html = list.map(m => `<option style="background-color: rgb(45, 40, 40);" value="${m.id}">${m.title}</option>`);

    html.unshift(`<option value="">Chọn phim đang chiếu...</option>`);

    document.getElementById('selectMovies').innerHTML = html.join('');
};

// ====== SUBMIT ======
document.getElementById('modalAddTicket').addEventListener('submit', (e) => {
    e.preventDefault();

    let name = document.getElementById('seachNameUser');
    let movieId = document.getElementById('selectMovies');
    let time = document.getElementById('selectTime');
    let seatInput = document.getElementById('seatMovie');
    let method = document.getElementById('methodPayment');
    let status = document.getElementById('statusPayment');
    let note = document.getElementById('adminNote');

    let valid = true;

    // ===== USER =====
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.email === name.value.trim());

    if (!name.value.trim()) {
        valiName.innerText = "Không được để trống email";
        valiName.style.display = 'block';
        valid = false;
    } else if (!user) {
        valiName.innerText = "Email không tồn tại";
        valiName.style.display = 'block';
        valid = false;
    } else {
        valiName.style.display = 'none';
    }

    if (!movieId.value) {
        valiMovie.style.display = 'block';
        valid = false;
    } else valiMovie.style.display = 'none';

    if (!time.value) {
        valiTime.style.display = 'block';
        valid = false;
    } else valiTime.style.display = 'none';

    if (!seatInput.value.trim()) {
        valiSeat.style.display = 'block';
        valid = false;
    } else valiSeat.style.display = 'none';

    if (!method.value) {
        valiMethod.style.display = 'block';
        valid = false;
    } else valiMethod.style.display = 'none';

    if (!status.value) {
        valiStatus.style.display = 'block';
        valid = false;
    } else valiStatus.style.display = 'none';

    if (!valid) return;

    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

    let movie = movies.find(m => m.id == movieId.value);

    let seats = seatInput.value.split(',').map(s => s.trim().toUpperCase());

    // ===== CHECK GHẾ =====
    let oldSeats = [];
    if (flagEditTicket !== -1) {
        oldSeats = tickets[flagEditTicket].seats;
    }

    let isDuplicate = seats.some(seat =>
        movie.seats.includes(seat) && !oldSeats.includes(seat)
    );

    if (isDuplicate) {
        valiSeat.innerText = "Ghế đã được đặt!";
        valiSeat.style.display = 'block';
        return;
    }

    let seatCount = seats.length;
    let price = +movie.ticketPrice;
    let total = seatCount * price;

    let newTicket = {
        id: Date.now(),
        ticketCode: `VE-${Date.now()}`,
        customerName: user.fullName,
        customerEmail: user.email,

        movieId: movie.id,
        movieTitle: movie.title,

        showDate: new Date().toISOString().split('T')[0],
        showTime: time.options[time.selectedIndex].text,

        seats,
        seatCount,

        pricePerSeat: price,
        totalAmount: total,

        paymentMethod: +method.value,
        paymentStatus: status.value == "1",

        createdAt: new Date().toISOString(),
        note: note.value,

        statusDisplay: status.value == "1" ? "Đã Thanh Toán" : "Chờ xử lý"
    };

    if (flagEditTicket === -1) {
        tickets.unshift(newTicket);
        movie.seats.push(...seats);
        showToast('Thông báo', 'Thêm thành công', 'assets');
    } else {
        tickets[flagEditTicket] = newTicket;
        flagEditTicket = -1;
        showToast('Thông báo', 'Cập nhật thành công', 'assets');
    }

    localStorage.setItem('tickets', JSON.stringify(tickets));
    localStorage.setItem('movies', JSON.stringify(movies));

    closeModal();
    renderTickets();
});

// ====== EDIT ======
const editTicket = (id) => {
    let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

    let index = tickets.findIndex(t => t.id == id);
    let t = tickets[index];

    flagEditTicket = index;

    modal.style.display = 'flex';
    loadMovies();

    seachNameUser.value = t.customerEmail || "";
    selectMovies.value = t.movieId;
    selectTime.value = t.showTime;
    seatMovie.value = t.seats.join(', ');
};

// ====== DELETE ======
const deleteTicket = (id) => {
    deleteId = id;

    document.querySelector("#logout h3").innerText = "Xóa vé";
    document.querySelector("#logout p").innerText = "Bạn có chắc muốn xóa vé này không?";

    document.getElementById("customConfirm").style.display = "block";
};

// ====== SEARCH ======
const searchTicket = () => {
    let keyword = searchInput.value.trim();

    localStorage.setItem('keyword', keyword);
    localStorage.setItem('currentPage', 1);

    renderTickets();
};

searchInput.addEventListener('input', searchTicket);

// ====== AUTO TOTAL ======
seatMovie.addEventListener('input', updateTotal);
selectMovies.addEventListener('change', updateTotal);

function updateTotal() {
    let movieId = selectMovies.value;
    let seatInput = seatMovie.value;

    if (!movieId || !seatInput) return;

    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let movie = movies.find(m => m.id == movieId);

    let seats = seatInput.split(',').map(s => s.trim());
    let total = seats.length * movie.ticketPrice;

    document.querySelector('.price-display').innerText = total.toLocaleString() + " đ";
};
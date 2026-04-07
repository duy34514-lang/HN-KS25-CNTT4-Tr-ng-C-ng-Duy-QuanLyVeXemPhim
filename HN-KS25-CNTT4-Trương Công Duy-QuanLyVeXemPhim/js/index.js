let movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    releaseDate: "2026-30-12",
    status: 1,
    posterUrl:
      "https://media.vandal.net/m/10-2023/21/2023102115103968_13.jpg",
    description:
      "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận của mình.",
    ticketPrice: 95000,
    seats: ["F12", "F13"],
  },
  {
    id: 2,
    title: "Kung Fu Panda 4",
    titleVi: "Kung Fu Panda 4",
    genres: "Hoạt hình, Hài",
    duration: 94,
    releaseDate: "2026-30-12",
    status: 1,
    posterUrl:
      "https://th.bing.com/th/id/OIP.FuJp1uF55zxbCYe_8Q1zmgHaLu?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3https://example.com/images/kung-fu-panda-4-poster.jpg",
    description:
      "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm người kế nhiệm.",
    ticketPrice: 80000,
    seats: ["H10", "H11", "H12"],
  },
  {
    id: 3,
    title: "Godzilla x Kong: The New Empire",
    titleVi: "Godzilla x Kong: Đế Chế Mới",
    genres: "Hành động, Viễn tưởng",
    duration: 115,
    releaseDate: "2026-30-06",
    status: 1,
    posterUrl:
      "https://th.bing.com/th/id/OIP.HW_93QLvVf35iPiubfWZ_gHaK-?w=117&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description:
      "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
    ticketPrice: 88000,
    seats: []
  },
  {
    id: 4,
    title: "Mai",
    titleVi: "Mai",
    genres: "Tâm lý, Tình cảm",
    duration: 131,
    releaseDate: "2026-30-02",
    status: 1,
    posterUrl:
      "https://th.bing.com/th/id/OIP.Sx8YgZoRHfoHyJhkvpoChgHaJQ?w=144&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description:
      "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống.",
    ticketPrice: 80000,
    seats: ["G5"],
  },
  {
    id: 5,
    title: "Exhuma",
    titleVi: "Exhuma: Quật Mộ Trùng Ma",
    genres: "Kinh dị, Bí ẩn",
    duration: 134,
    releaseDate: "2026-30-09",
    status: 1,
    posterUrl:
      "https://static2.vieon.vn/vieplay-image/poster_v4/2025/05/23/z1i758tc_660x946-quatmotrungma.png",
    description:
      "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
    ticketPrice: 80000,
    seats: []
  },
];
let tickets = [
  {
    id: 1001,
    ticketCode: "VE-1001",
    customerName: "Nguyễn Văn A",
    movieId: 1,
    customerEmail: 'nguyenvana@gmail.com',
    movieTitle: "Dune: Hành Tinh Cát - Phần 2",
    showDate: "2026-03-15",
    showTime: "10:00",
    seats: ["F12", "F13"],
    seatCount: 2,
    pricePerSeat: 90000,
    totalAmount: 180000,
    paymentMethod: 0, // 0: "Tiền mặt", 1: "Chuyển khoản", 2: "Thẻ ngân hàng", 3: "Ví điện tử", 4: "Khác"
    paymentStatus: true,
    createdAt: "2026-03-10T14:30:00Z",
    note: "Khách yêu cầu ghế gần lối đi",
    statusDisplay: "Đã Thanh Toán"
  },
  {
    id: 1002,
    ticketCode: "VE-1002",
    customerName: "Trần Thị B",
    customerEmail:'tranthib@gmail.com',
    movieId: 4,
    movieTitle: "Mai",
    showDate: "2026-03-16",
    showTime: "13:30",
    seats: ["G5"],
    seatCount: 1,
    pricePerSeat: 90000,
    totalAmount: 90000,
    paymentMethod: 1, // 1: "Chuyển khoản"
    paymentStatus: false,
    createdAt: "2026-03-11T09:15:00Z",
    note: "",
    statusDisplay: "Chờ xử lý"
  },
  {
    id: 1003,
    ticketCode: "VE-1003",
    customerName: "Lê Văn C",
    movieId: 2,
    customerEmail: 'levanc@gmail.com',
    movieTitle: "Kung Fu Panda 4",
    showDate: "2026-03-17",
    showTime: "19:00",
    seats: ["H10", "H11", "H12"],
    seatCount: 3,
    pricePerSeat: 90000,
    totalAmount: 270000,
    paymentMethod: 2, // 2: "Thẻ ngân hàng"
    paymentStatus: true,
    createdAt: "2026-03-12T16:45:00Z",
    note: "Combo bắp nước tặng kèm",
    statusDisplay: "Đã Thanh Toán"
  },
  {
    id: 1004,
    ticketCode: "VE-1004",
    customerName: "Nguyễn văn d",
    customerEmail: 'nguyenvand@gmail.com',
    movieId: 2,
    movieTitle: "Kung Fu Panda 4",
    showDate: "2026-03-17",
    showTime: "19:00",
    seats: ["H10", "H11", "H12"],
    seatCount: 3,
    pricePerSeat: 90000,
    totalAmount: 270000,
    paymentMethod: 2, // 2: "Thẻ ngân hàng"
    paymentStatus: true,
    createdAt: "2026-03-12T16:45:00Z",
    note: "Combo bắp nước tặng kèm",
    statusDisplay: "Đã Thanh Toán"
  },
  {
    id: 1005,
    ticketCode: "VE-1005",
    customerName: "Lê Văn o",
    movieId: 2,
    customerEmail: 'levano@gmail.com',
    movieTitle: "Kung Fu Panda 4",
    showDate: "2026-03-17",
    showTime: "19:00",
    seats: ["H10", "H11", "H12"],
    seatCount: 3,
    pricePerSeat: 90000,
    totalAmount: 270000,
    paymentMethod: 2, // 2: "Thẻ ngân hàng"
    paymentStatus: true,
    createdAt: "2026-03-12T16:45:00Z",
    note: "Combo bắp nước tặng kèm",
    statusDisplay: "Đã Thanh Toán"
  },
  {
    id: 1006,
    ticketCode: "VE-1006",
    customerName: "Lê Văn C",
    movieId: 2,
    movieTitle: "Kung Fu Panda 4",
    showDate: "2026-03-17",
    showTime: "19:00",
    seats: ["H10", "H11", "H12"],
    seatCount: 3,
    pricePerSeat: 90000,
    totalAmount: 270000,
    paymentMethod: 2, // 2: "Thẻ ngân hàng"
    paymentStatus: true,
    createdAt: "2026-03-12T16:45:00Z",
    note: "Combo bắp nước tặng kèm",
    statusDisplay: "Đã Thanh Toán"
  },
  
];

let ticketsCheck = JSON.parse(localStorage.getItem('tickets')) || [];
if (ticketsCheck.length == 0 || !ticketsCheck) {
    localStorage.setItem('tickets', JSON.stringify(tickets));
}

let moviesCheck = JSON.parse(localStorage.getItem('movies')) || [];
if (moviesCheck.length == 0 || !moviesCheck) {
    localStorage.setItem('movies', JSON.stringify(movies));
}
const goToPage = () => {
    window.location.href = "https://www.tiktok.com/@rickastleyofficial/video/7593022588272561430";
};
const renderMovieHot = () => {
    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let moviesMovies = document.querySelector('.movie-grid');
    let showMoreMovies = document.querySelector('.view-all');
    let scan = movies.slice(0, 4).map((e) => {
        return `
            <div class="movie-card">
                <div class="poster"><img src="${e.posterUrl}" alt="Dune"></div>
                <h3>${e.titleVi}</h3>
                <h3>${e.title}</h3>
                <p>${e.duration} phút • ${e.genres}</p>
                <button onclick="bookTicket(${e.id})" class="btn-buy">Mua Vé</button>
            </div>`;
    });
  moviesMovies.innerHTML = scan.join('');
  let scanHotMovie = document.getElementById('movieHot');
  scanHotMovie.innerHTML = `
        <div class="hero-content">
            <div class="trending-badge">
                </span><i class="fa-solid fa-circle"></i><span class="dot">Đang Thịnh Hành
            </div>
            <h1 class="hero-title">${movies[0].title}<br></h1>
            <p class="hero-description">
                ${movies[0].description}
            </p>
            <div class="hero-actions">
                <button onclick="bookTicket(${movies[0].id})" class="btn btn-red">
                    <img src="../assets/Icon (1).png" alt=""> Đặt Vé Ngay
                </button>
                <button onclick="goToPage()" class="btn btn-dark">
                    <i class="fa-regular fa-circle-play"></i> Xem Trailer
                </button>
            </div>
        </div>`;
  scanHotMovie.style.backgroundImage = `url("${movies[0].posterUrl}")`;
  scanHotMovie.style.backgroundSize = "cover";
  scanHotMovie.style.backgroundPosition = "center";
  scanHotMovie.style.backgroundRepeat = "no-repeat";
};
renderMovieHot();
document.querySelector('.view-all').addEventListener('click', (e) => {
    e.preventDefault();
    let movies = JSON.parse(localStorage.getItem('movies')) || [];
    let moviesMovies = document.querySelector('.movie-grid');
    let scan = movies.map((e) => {
        return `
            <div class="movie-card">
                <div class="poster"><img src="${e.posterUrl}" alt="Dune"></div>
                <h3>${e.title}</h3>
                <p>${e.duration} phút • ${e.genres}</p>
                <button onclick="bookTicket(${e.id})" class="btn-buy">Mua Vé</button>
            </div>`;
    });
    moviesMovies.innerHTML = scan.join('');
});

let users = JSON.parse(localStorage.getItem('users'));
let currentUser = JSON.parse(localStorage.getItem('currentUser'));
let flagSub = 0;
if (currentUser) {
    if (currentUser.role == 'admin') {
        window.location.href = "./admin-quanlyphim.html";
    } else {
        let outIn = document.getElementById('out-in');
        outIn.innerText = 'Đăng xuất';
    }
}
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
const out = () => {
    let modal = document.getElementById("customConfirm");
    modal.style.display = "block"; // mở luôn
};
const getOutIn = () => {
    let btnCancel = document.getElementById("btnCancel");
    let btnConfirm = document.getElementById("btnConfirm");
    
    if (currentUser) {
        out();
        btnCancel.onclick = () => {
            document.getElementById("customConfirm").style.display = "none";
            return;
        };
        btnConfirm.onclick = () => {
            document.getElementById("customConfirm").style.display = "none";
            localStorage.removeItem('currentUser');
            window.location.href = "./login.html";
        };
    } else {
        window.location.href = "./login.html";
    }
}

//subscribe

let formSubscribe = document.querySelector(".subscribe-form");
formSubscribe.addEventListener('submit', (e) => {
    e.preventDefault();
    let emailSubscribe = document.getElementById('email-subscribe').value.trim();
    let btnCancel = document.getElementById("btnCancel");
    let btnConfirm = document.getElementById("btnConfirm");
    let modalTitle = document.getElementById('modal-title');
    let modalContent = document.getElementById('modal-content');
    modalTitle.innerText = 'Đăng ký';
    modalContent.innerText = 'Bạn xác nhận đăng ký thành viên';
    out();
    btnCancel.onclick = () => {
        document.getElementById("customConfirm").style.display = "none";
        return;
    };
    btnConfirm.onclick = () => {
        document.getElementById("customConfirm").style.display = "none";
        let result = users.findIndex((e) => e.email == emailSubscribe);
        if (result == -1) {
            showToast('Email tài khoản không tồn tại', '');
        } else {
            users[result].member = true;
            localStorage.setItem('users', JSON.stringify(users));
        }
    };
});

const renderSeat = () => {
  let seatRowOne = document.getElementById('seatRowOne');

}

//=======Book Ticket======

const bookTicket = (id) => {
  if (!localStorage.getItem('currentUser')) {
    out();
    document.getElementById('modal-title').innerText = 'Lỗi Đặt Vé';
    document.getElementById('modal-content').innerText = 'Bạn phải đăng hập để đặt vé, bạn có muốn đăng nhập ?';
    document.getElementById("btnCancel").onclick = () => {
    document.getElementById("customConfirm").style.display = "none";
      return;
    };
    document.getElementById("btnConfirm").onclick = () => {
      document.getElementById("customConfirm").style.display = "none";
      localStorage.removeItem('currentUser');
      window.location.href = "./login.html";
    };
  } else {
    ticketModal.style.display = 'flex';
  }
}

document.getElementById('book-ticket').addEventListener('submit', (e) => {
  e.preventDefault();
  let tickets = JSON.parse()
});

// Lấy các phần tử
const ticketModal = document.getElementById('ticketModalOverlay');
const closeBtnX = document.getElementById('closeTicketModal');
const cancelBtn = document.getElementById('cancelTicket');

function closeBookingModal() {
    ticketModal.style.display = 'none';
}

closeBtnX.onclick = closeBookingModal;
cancelBtn.onclick = closeBookingModal;
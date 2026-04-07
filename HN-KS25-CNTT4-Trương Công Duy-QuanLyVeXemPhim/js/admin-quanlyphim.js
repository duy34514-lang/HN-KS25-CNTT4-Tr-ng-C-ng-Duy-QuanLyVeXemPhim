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



const convertTime = (string) => { //2007-27-12
    return `${string[5]}${string[6]}-${string[8]}${string[9]}-${string[0]}${string[1]}${string[2]}${string[3]}`;
}

let currentUser = JSON.parse(localStorage.getItem('currentUser')) ;
document.getElementById('email-admin').innerText = `${currentUser.email}`;

// ====== LOGOUT ======
const out = () => {
    document.getElementById("customConfirm").style.display = "block";
};

document.getElementById("btnCancel").onclick = () => {
    document.getElementById("customConfirm").style.display = "none";
};

document.getElementById("btnConfirm").onclick = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "./index.html";
};

// ====== GLOBAL ======
let flagEdit = -1; // -1 = thêm mới, >=0 = index đang edit
//fomat date 

// ====== MỞ MODAL THÊM ======
const btnAddMovie = document.querySelector(".btn-add");

btnAddMovie.onclick = () => {
    flagEdit = -1;
    document.getElementById("formAddMovie").reset();
    document.getElementById("movieStatus").value = "Đang chiếu"; // default
    document.getElementById("addMovieModal").style.display = "flex";
};

// ====== ĐÓNG MODAL ======
const closeAddMovie = () => {
    document.getElementById("addMovieModal").style.display = "none";
};

// ====== SUBMIT FORM ======
const form = document.getElementById("formAddMovie");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("movieTitle");
    let genre = document.getElementById("movieGenre");
    let duration = document.getElementById("movieDuration");
    let releaseDate = document.getElementById("movieRelease");
    let status = document.getElementById("movieStatus");
    let description = document.getElementById("movieDesc");
    let posterUrl = document.getElementById("moviePoster");
    let price = document.getElementById("moviePrice");
    // ===== VALIDATE =====
    let valid = true;

    if (!name.value.trim()) {
        document.getElementById("valiName").style.display = "block";
        valid = false;
    } else {
        document.getElementById("valiName").style.display = "none";
    }

    if (!genre.value) {
        document.getElementById('valiGenre').style.display = 'block';
        valid = false;
    } else {
        document.getElementById('valiGenre').style.display = 'none';
    }

    if (!duration.value.trim()) {
        document.getElementById("valiTime").innerText = "Không được để trống";
        document.getElementById("valiTime").style.display = "block";
        valid = false;
    } else if (isNaN(duration.value)) {
        document.getElementById("valiTime").innerText = "Phải là số";
        document.getElementById("valiTime").style.display = "block";
        valid = false;
    } else if (+duration.value <= 0) {
        document.getElementById("valiTime").innerText = "Thời lượng phải lớn hơn 0";
        document.getElementById("valiTime").style.display = "block";
        valid = false;
    } else {
        document.getElementById("valiTime").style.display = "none";
    }


    if (!releaseDate.value) {
        document.getElementById("valiDate").innerText = "Không được để trống";
        document.getElementById("valiDate").style.display = "block";
        valid = false;
    } else {
        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let inputDate = new Date(releaseDate.value + "T00:00:00");

        if (status.value == "3") { // đã chiếu
            if (inputDate >= today) {
                document.getElementById("valiDate").innerText = "Phim đã chiếu phải có ngày nhỏ hơn hôm nay";
                document.getElementById("valiDate").style.display = "block";
                valid = false;
            } else {
                document.getElementById("valiDate").style.display = "none";
            }

        } else if (status.value == "1") { // đang chiếu
            if (inputDate.getTime() !== today.getTime()) {
                document.getElementById("valiDate").innerText = "Phim đang chiếu phải là ngày hôm nay";
                document.getElementById("valiDate").style.display = "block";
                valid = false;
            } else {
                document.getElementById("valiDate").style.display = "none";
            }

        } else if (status.value == "2") { // sắp chiếu
            if (inputDate < today) {
                document.getElementById("valiDate").innerText = "Phim sắp chiếu phải từ hôm nay trở đi";
                document.getElementById("valiDate").style.display = "block";
                valid = false;
            } else {
                document.getElementById("valiDate").style.display = "none";
            }
        }
    }

    if (!status.value) {
        document.getElementById("valiStatus").innerText = "Vui lòng chọn trạng thái";
        document.getElementById("valiStatus").style.display = "block";
        valid = false;
    } else if (!["1", "2", "3"].includes(status.value)) {
        document.getElementById("valiStatus").innerText = "Trạng thái không hợp lệ";
        document.getElementById("valiStatus").style.display = "block";
        valid = false;
    } else {
        document.getElementById("valiStatus").style.display = "none";
    }

    if (!posterUrl.value.trim()) {
        document.getElementById("valiImg").style.display = "block";
        valid = false;
    }

    if (!description.value.trim()) {
        document.getElementById("valiDesc").innerText = "Không được để trống";
        document.getElementById("valiDesc").style.display = "block";
        valid = false;
    } else if (description.value.trim().length < 10) {
        document.getElementById("valiDesc").innerText = "Mô tả phải ít nhất 10 ký tự";
        document.getElementById("valiDesc").style.display = "block";
        valid = false;
    } else {
        document.getElementById("valiDesc").style.display = "none";
    }

    if (!price.value.trim()) {
        document.getElementById("valiPrice").innerText = "Không được để trống";
        document.getElementById("valiPrice").style.display = "block";
        valid = false;
    } else if (isNaN(price.value)) {
        document.getElementById("valiPrice").innerText = "Phải là số";
        document.getElementById("valiPrice").style.display = "block";
        valid = false;
    } else if (+price.value <= 0) {
        document.getElementById("valiPrice").innerText = "Giá phải lớn hơn 0";
        document.getElementById("valiPrice").style.display = "block";
        valid = false;
    } else {
        document.getElementById("valiPrice").style.display = "none";
    }

    if (!valid) return;

    // ===== DATA =====
    let movies = JSON.parse(localStorage.getItem("movies")) || [];

    let movie = {
        id: `${name.value[0]}${Date.now()}`,
        title: name.value,
        genres: genre.value,
        duration: duration.value,
        releaseDate: releaseDate.value,
        status: status.value,
        description: description.value,
        posterUrl: posterUrl.value,
        ticketPrice: price.value,
        seats : []
    };

    // ===== ADD / EDIT =====
    if (flagEdit === -1) {
        movies.unshift(movie);
    } else {
        movies[flagEdit] = movie;
        flagEdit = -1;
    }

    localStorage.setItem("movies", JSON.stringify(movies));
    showToast('Tốt', 'Thêm phim thành công', 'assets');
    closeAddMovie();
    renderMovies();
});

// ------Edit --------
const editMovie = (id) => {
    let movies = JSON.parse(localStorage.getItem("movies")) || [];
    let movie = movies.find((e) => e.id == id);
    flagEdit = movies.findIndex((e) => id == e.id);
    document.querySelector('#clickAdd').textContent = 'Cập nhật';
    document.getElementById("movieTitle").value = movie.title;
    document.getElementById("movieGenre").value = movie.genres;
    document.getElementById("movieDuration").value = movie.duration;
    document.getElementById("movieRelease").value = movie.releaseDate;
    document.getElementById("movieStatus").value = movie.status;
    document.getElementById("movieDesc").value = movie.description;
    document.getElementById("moviePoster").value = movie.posterUrl;
    document.getElementById("moviePrice").value = movie.ticketPrice;
    document.getElementById("addMovieModal").style.display = "flex";
};

// ====== RENDER TABLE ======
let flagSeach = '';
let flagFilter = 0;
let itemsOfPage = 5;
const renderMovies = () => {
    let tbody = document.querySelector("tbody");
    let allMovie = JSON.parse(localStorage.getItem('movies')) || [];
        if (flagSeach) {
        let keyword = flagSeach.toLowerCase().trim();
        allMovie = allMovie.filter((e) => {
            return e.title.toLowerCase().includes(keyword);
        });
    }
    let array = flagFilter == 0  ? allMovie : allMovie?.filter(e => e.status == flagFilter);
    let currentPage = +localStorage.getItem('currentPage') || 1;
    localStorage.setItem('totalPage', Math.ceil(array.length / itemsOfPage)); ;
    let start = (currentPage - 1)*itemsOfPage;
    let end = start + itemsOfPage;
    let movies = array.slice(start, end);
    tbody.innerHTML = "";
    movies.forEach((movie) => {
        let tr = `
        <tr>
            <td><img src="${movie.posterUrl}" class="poster"></td>
            <td>
                <div class="movie-name">${movie.title}</div>
                <div class="sub-name"></div>
            </td>
            <td><span class="tag">${movie.genres}</span></td>
            <td>${movie.duration} phút</td>
            <td>${convertTime(movie.releaseDate)}</td>
            <td>
                <span class="status ${movie.status == 1 ? "showing" :movie.status == 2 ? "coming" : "ended"}">
                ${movie.status == 1 ? "Đang chiếu" :movie.status == 2 ? "Sắp chiếu" : "Đã chiếu"}
                </span>
            </td>
            <td class="actions">
                <i class="fas fa-pencil-alt" onclick="editMovie('${movie.id}')"></i>
                <i class="far fa-times-circle" onclick="deleteMovie('${movie.id}')"></i>
            </td>
        </tr>
        `;
        tbody.innerHTML += tr;
    });
    document.getElementById('allInOne').innerText = `Đang chiếu (${allMovie.reduce((a, e) => { return e.status == 1 ? a += 1 : a},0)})`;
    document.getElementById('allInTwo').innerText = `Sắp chiếu (${allMovie.filter((e) => e.status == 2).length})`;
    document.getElementById('allInThree').innerText = `Sắp chiếu (${allMovie.filter((e) => e.status == 3).length})`;
    document.getElementById('all').innerText = `Tất cả (${allMovie.length})`;
    document.getElementById('currentPage').innerText = `${currentPage}`;
    document.getElementById('lastPage').innerText = `${localStorage.getItem('totalPage')}`;
    document.getElementById('total-page').innerText = `${allMovie.length}`;
};
renderMovies();

document.getElementById('all').onclick = () => {
    flagFilter = 0;
    document.getElementById('allInOne').classList.remove('active');
    document.getElementById('allInTwo').classList.remove('active');
    document.getElementById('allInThree').classList.remove('active');
    document.getElementById('all').classList.add('active');
    localStorage.setItem('currentPage', 1);
    renderMovies();
}
document.getElementById('allInOne').onclick = () => {
    flagFilter = 1;
    document.getElementById('allInTwo').classList.remove('active');
    document.getElementById('allInThree').classList.remove('active');
    document.getElementById('all').classList.remove('active');
    document.getElementById('allInOne').classList.add('active');
    localStorage.setItem('currentPage', 1);
    renderMovies();
}
document.getElementById('allInTwo').onclick = () => {
    flagFilter = 2;
    document.getElementById('allInOne').classList.remove('active');
    document.getElementById('allInThree').classList.remove('active');
    document.getElementById('all').classList.remove('active');
    document.getElementById('allInTwo').classList.add('active');
    localStorage.setItem('currentPage', 1);
    renderMovies();
}
document.getElementById('allInThree').onclick = () => {
    flagFilter = 3;
    document.getElementById('allInOne').classList.remove('active');
    document.getElementById('allInTwo').classList.remove('active');
    document.getElementById('all').classList.remove('active');
    document.getElementById('allInThree').classList.add('active');
    localStorage.setItem('currentPage', 1);
    renderMovies();
}

const back = () => {
    let currentPage = +localStorage.getItem('currentPage') || 1;
    if (currentPage <= 1) {
        return;
    }
    currentPage -= 1;
    localStorage.setItem('currentPage', currentPage);
    renderMovies();
}
const next = () => {
    let currentPage = +localStorage.getItem('currentPage') || 1;
    let totalPage = +localStorage.getItem('totalPage');
    if (currentPage >= totalPage) {
        return;
    }
    currentPage += 1;
    localStorage.setItem('currentPage', currentPage);
    renderMovies();
}

// ====== DELETE ======
const deleteMovie = (id) => {
    let movies = JSON.parse(localStorage.getItem("movies")) || [];
    let index = movies.findIndex((e) => e.id == id);
    document.getElementById('deleteModalOverlay').innerHTML = `
        <div class="dm-box">
            <div class="dm-warning-circle">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z">
                    </path>
                    <line x1="12" y1="9" x2="12" y2="13"></line>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
            </div>
    
            <h3 class="dm-title">Xác nhận xóa phim</h3>
    
            <p class="dm-message">
                Bạn có chắc chắn muốn xóa phim <strong>"${movies[index].title}"</strong> không? Hành động này không thể hoàn
                tác.
            </p>
    
            <div class="dm-actions">
                <button id="dmBtnCancel" class="dm-btn dm-btn-secondary">Hủy</button>
                <button id="dmBtnConfirm" class="dm-btn dm-btn-danger">Xóa ngay</button>
            </div>
        </div>`;
    document.getElementById('deleteModalOverlay').style.display = 'block';
    document.getElementById("dmBtnCancel").onclick = () => {
        document.getElementById("deleteModalOverlay").style.display = "none";
    };

    document.getElementById("dmBtnConfirm").onclick = () => {
        movies.splice(index, 1);
        localStorage.setItem("movies", JSON.stringify(movies));
        document.getElementById("deleteModalOverlay").style.display = "none";
        renderMovies();

    };
    // if (flag) {
    //     movies.splice(index, 1);
    //     localStorage.setItem("movies", JSON.stringify(movies));
    //     renderMovies();
    // }
};

//=======seach movie========
document.getElementById('seach-movie').addEventListener('submit',(e) => {
    e.preventDefault();
    flagSeach = document.getElementById('seachMovie').value;
    renderMovies();
});
document.getElementById('close-seach').onclick =() => {
    flagSeach = '';
    document.getElementById('seach-movie').reset();
    renderMovies();
}

document.getElementById('seach-page').addEventListener('submit', (e) => {
    e.preventDefault();
    let page = +document.getElementById('seachPage').value.trim();
    if (isNaN(page)) {
        document.getElementById('seach-page').reset();
        return;
    }
    if (page <= 0 || page > +localStorage.getItem('totalPage')) {
        document.getElementById('seach-page').reset();
        return;
    } else {
        localStorage.setItem('currentPage', page);
        renderMovies();
    }
    document.getElementById('seach-page').reset();
});

// ====== INIT ======
renderMovies();
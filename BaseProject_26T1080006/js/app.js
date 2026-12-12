// =========================================================
// NexPlay - File JavaScript dùng chung cho cả 4 trang
// Dữ liệu lấy từ FreeToGame API (có dữ liệu dự phòng khi lỗi mạng/CORS)
// =========================================================

const FALLBACK_GAMES = [
  {
    id: 475,
    title: "Genshin Impact",
    thumbnail: "https://www.freetogame.com/g/475/thumbnail.jpg",
    short_description: "Tựa game nhập vai hành động thế giới mở theo phong cách anime tại vùng đất Teyvat.",
    game_url: "https://www.freetogame.com/open/genshin-impact",
    genre: "Action RPG",
    platform: "PC (Windows)",
    publisher: "miHoYo",
    developer: "miHoYo",
    release_date: "2020-09-28"
  },
  {
    id: 466,
    title: "Valorant",
    thumbnail: "https://www.freetogame.com/g/466/thumbnail.jpg",
    short_description: "Game bắn súng chiến thuật 5v5 kết hợp kỹ năng đặc vụ độc đáo từ Riot Games.",
    game_url: "https://www.freetogame.com/open/valorant",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Riot Games",
    developer: "Riot Games",
    release_date: "2020-06-02"
  },
  {
    id: 540,
    title: "Overwatch 2",
    thumbnail: "https://www.freetogame.com/g/540/thumbnail.jpg",
    short_description: "Game bắn súng anh hùng 5v5 lấy bối cảnh tương lai khoa học viễn tưởng từ Blizzard.",
    game_url: "https://www.freetogame.com/open/overwatch-2",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Blizzard Entertainment",
    developer: "Blizzard Entertainment",
    release_date: "2022-10-04"
  },
  {
    id: 286,
    title: "League of Legends",
    thumbnail: "https://www.freetogame.com/g/286/thumbnail.jpg",
    short_description: "Đấu trường chiến thuật MOBA 5v5 nổi tiếng thế giới với hơn 160 vị tướng.",
    game_url: "https://www.freetogame.com/open/league-of-legends",
    genre: "MOBA",
    platform: "PC (Windows)",
    publisher: "Riot Games",
    developer: "Riot Games",
    release_date: "2009-10-27"
  },
  {
    id: 517,
    title: "Lost Ark",
    thumbnail: "https://www.freetogame.com/g/517/thumbnail.jpg",
    short_description: "Game nhập vai hành động MMORPG góc nhìn từ trên xuống với hệ thống chiến đấu mãn nhãn.",
    game_url: "https://www.freetogame.com/open/lost-ark",
    genre: "ARPG",
    platform: "PC (Windows)",
    publisher: "Amazon Games",
    developer: "Smilegate RPG",
    release_date: "2022-02-11"
  },
  {
    id: 452,
    title: "Call Of Duty: Warzone",
    thumbnail: "https://www.freetogame.com/g/452/thumbnail.jpg",
    short_description: "Đấu trường sinh tồn Battle Royale quy mô lớn miễn phí từ dòng game Modern Warfare.",
    game_url: "https://www.freetogame.com/open/call-of-duty-warzone",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Activision",
    developer: "Infinity Ward",
    release_date: "2020-03-10"
  },
  {
    id: 471,
    title: "Apex Legends",
    thumbnail: "https://www.freetogame.com/g/471/thumbnail.jpg",
    short_description: "Game bắn súng sinh tồn theo đội 3 người với nhịp độ nhanh và kỹ năng huyền thoại.",
    game_url: "https://www.freetogame.com/open/apex-legends",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Electronic Arts",
    developer: "Respawn Entertainment",
    release_date: "2019-02-04"
  },
  {
    id: 516,
    title: "PUBG: BATTLEGROUNDS",
    thumbnail: "https://www.freetogame.com/g/516/thumbnail.jpg",
    short_description: "Tựa game bắn súng sinh tồn kinh điển 100 người chơi nhảy dù trên đảo hoang.",
    game_url: "https://www.freetogame.com/open/pubg",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "KRAFTON, Inc.",
    developer: "KRAFTON, Inc.",
    release_date: "2022-01-12"
  },
  {
    id: 57,
    title: "Fortnite",
    thumbnail: "https://www.freetogame.com/g/57/thumbnail.jpg",
    short_description: "Game sinh tồn kết hợp xây dựng công trình sáng tạo đầy màu sắc của Epic Games.",
    game_url: "https://www.freetogame.com/open/fortnite-battle-royale",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Epic Games",
    developer: "Epic Games",
    release_date: "2017-09-26"
  },
  {
    id: 448,
    title: "Path of Exile",
    thumbnail: "https://www.freetogame.com/g/448/thumbnail.jpg",
    short_description: "Game nhập vai chặt chém tăm tối với cây kỹ năng khổng lồ và chế độ mùa giải hấp dẫn.",
    game_url: "https://www.freetogame.com/open/path-of-exile",
    genre: "MMORPG",
    platform: "PC (Windows)",
    publisher: "Grinding Gear Games",
    developer: "Grinding Gear Games",
    release_date: "2013-10-23"
  },
  {
    id: 455,
    title: "World of Tanks",
    thumbnail: "https://www.freetogame.com/g/455/thumbnail.jpg",
    short_description: "Game chiến thuật bắn tăng trực tuyến với hàng trăm mẫu xe tăng lịch sử.",
    game_url: "https://www.freetogame.com/open/world-of-tanks",
    genre: "Strategy",
    platform: "PC (Windows)",
    publisher: "Wargaming",
    developer: "Wargaming",
    release_date: "2011-04-12"
  },
  {
    id: 521,
    title: "Diablo Immortal",
    thumbnail: "https://www.freetogame.com/g/521/thumbnail.jpg",
    short_description: "Phiên bản MMOARPG của dòng game Diablo huyền thoại hỗ trợ chơi chéo PC và Mobile.",
    game_url: "https://www.freetogame.com/open/diablo-immortal",
    genre: "MMORPG",
    platform: "PC (Windows)",
    publisher: "Blizzard Entertainment",
    developer: "Blizzard Entertainment",
    release_date: "2022-06-02"
  }
];

// Lấy danh sách game từ FreeToGame API (có fallback nếu bị chặn CORS hoặc mất mạng)
async function fetchAllGames() {
  const apiUrl = "https://www.freetogame.com/api/games";
  const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(apiUrl);

  try {
    const res = await fetch(apiUrl);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {}

  try {
    const res = await fetch(proxyUrl);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.warn("Không gọi được FreeToGame API, dùng dữ liệu dự phòng.");
  }

  return FALLBACK_GAMES;
}

// Lấy chi tiết 1 game theo ID từ FreeToGame API
async function fetchGameDetail(id) {
  const apiUrl = "https://www.freetogame.com/api/game?id=" + id;
  const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(apiUrl);

  try {
    const res = await fetch(apiUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.id) return data;
    }
  } catch (err) {}

  try {
    const res = await fetch(proxyUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.id) return data;
    }
  } catch (err) {}

  const found = FALLBACK_GAMES.find((g) => String(g.id) === String(id)) || FALLBACK_GAMES[0];
  return {
    ...found,
    description: found.short_description + " Trải nghiệm hoàn toàn miễn phí trên hệ thống FreeToGame với cộng đồng người chơi đông đảo trên toàn thế giới.",
    minimum_system_requirements: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5 / AMD Ryzen 5",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 1050 Ti / Radeon RX 570",
      storage: "30 GB dung lượng trống"
    },
    screenshots: [
      { id: 1, image: found.thumbnail },
      { id: 2, image: "https://www.freetogame.com/g/" + found.id + "/thumbnail.jpg" },
      { id: 3, image: found.thumbnail }
    ]
  };
}

function getGenreKey(genreText) {
  const g = (genreText || "").toLowerCase();
  if (g.includes("shoot")) return "shooter";
  if (g.includes("mmorpg")) return "mmorpg";
  if (g.includes("rpg") || g.includes("arpg")) return "rpg";
  if (g.includes("strat")) return "strategy";
  if (g.includes("moba")) return "moba";
  if (g.includes("rac")) return "racing";
  if (g.includes("sport")) return "sports";
  return "other";
}

function getGenreLabel(genreText) {
  const key = getGenreKey(genreText);
  if (key === "shooter") return "Bắn súng";
  if (key === "mmorpg") return "MMORPG";
  if (key === "rpg") return "Nhập vai";
  if (key === "strategy") return "Chiến thuật";
  if (key === "moba") return "MOBA";
  if (key === "racing") return "Đua xe";
  if (key === "sports") return "Thể thao";
  return genreText || "Khác";
}

function formatDate(dateStr) {
  if (!dateStr || !dateStr.includes("-")) return dateStr || "Đang cập nhật";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function createGameCardHTML(game, badgeText = "", isHot = false) {
  const badgeHTML = badgeText
    ? `<span class="rank-badge ${isHot ? "hot" : ""}">${badgeText}</span>`
    : "";

  return `
    <article class="game-card">
      <div class="card-thumb">
        <img src="${game.thumbnail}" alt="${game.title}" loading="lazy">
        ${badgeHTML}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="genre-tag">${getGenreLabel(game.genre)}</span>
          <span class="date-text">${formatDate(game.release_date)}</span>
        </div>
        <h3 class="card-title">${game.title}</h3>
        <p class="card-platform">${game.platform || "PC (Windows)"}</p>
      </div>
      <footer class="card-footer">
        <a href="ChiTietGame.html?id=${game.id}" class="btn btn-secondary">Xem chi tiết</a>
      </footer>
    </article>
  `;
}

// ================= QUẢN LÝ YÊU THÍCH (localStorage) =================
const FAV_KEY = "nexplay_favorites";

function getFavorites() {
  const raw = localStorage.getItem(FAV_KEY);
  if (raw === null) {
    const initial = [FALLBACK_GAMES[0], FALLBACK_GAMES[1], FALLBACK_GAMES[4], FALLBACK_GAMES[3]];
    localStorage.setItem(FAV_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(raw) || [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem(FAV_KEY, JSON.stringify(list));
  updateFavCountUI();
}

function isFavorite(id) {
  return getFavorites().some((g) => String(g.id) === String(id));
}

function toggleFavorite(game) {
  const list = getFavorites();
  const index = list.findIndex((g) => String(g.id) === String(game.id));
  if (index >= 0) {
    list.splice(index, 1);
    saveFavorites(list);
    return false;
  } else {
    list.unshift({
      id: game.id,
      title: game.title,
      thumbnail: game.thumbnail,
      genre: game.genre,
      platform: game.platform,
      release_date: game.release_date
    });
    saveFavorites(list);
    return true;
  }
}

function removeFavorite(id) {
  const list = getFavorites().filter((g) => String(g.id) !== String(id));
  saveFavorites(list);
}

function updateFavCountUI() {
  const count = getFavorites().length;
  document.querySelectorAll(".js-fav-count").forEach((el) => {
    el.textContent = count;
  });
}

// ================= HEADER DROPDOWN & AUTH MODAL =================
function initHeaderAndAuth() {
  updateFavCountUI();

  const genreBtn = document.getElementById("genre-dropdown-btn");
  const genreMenu = document.getElementById("genre-dropdown-menu");
  if (genreBtn && genreMenu) {
    genreBtn.addEventListener("click", () => {
      const isOpen = !genreMenu.hidden;
      genreMenu.hidden = isOpen;
      genreBtn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  const accBtn = document.getElementById("account-menu-btn");
  const accMenu = document.getElementById("account-dropdown-menu");
  if (accBtn && accMenu) {
    accBtn.addEventListener("click", () => {
      const isOpen = !accMenu.hidden;
      accMenu.hidden = isOpen;
      accBtn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  document.addEventListener("click", (e) => {
    if (genreMenu && !document.getElementById("genre-dropdown-wrapper")?.contains(e.target)) {
      genreMenu.hidden = true;
      genreBtn?.setAttribute("aria-expanded", "false");
    }
    if (accMenu && !document.getElementById("account-menu-wrapper")?.contains(e.target)) {
      accMenu.hidden = true;
      accBtn?.setAttribute("aria-expanded", "false");
    }
  });

  const authModal = document.getElementById("auth-modal");
  const openModalBtn = document.getElementById("open-auth-modal");
  const closeModalBtn = document.getElementById("close-auth-modal");
  const cancelModalBtn = document.getElementById("cancel-auth-modal");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const authForm = document.getElementById("auth-form");
  const logoutBtn = document.getElementById("logout-btn");

  function renderUserUI() {
    const savedEmail = localStorage.getItem("nexplay_user");
    const btnLabel = document.getElementById("account-btn-label");
    const statusName = document.getElementById("account-status-name");
    const statusSub = document.getElementById("account-status-sub");

    if (savedEmail) {
      if (btnLabel) btnLabel.textContent = "Minh Khoa";
      if (statusName) statusName.textContent = "Minh Khoa";
      if (statusSub) statusSub.textContent = savedEmail;
      if (logoutBtn) logoutBtn.hidden = false;
    } else {
      if (btnLabel) btnLabel.textContent = "Tài khoản";
      if (statusName) statusName.textContent = "Chưa đăng nhập";
      if (statusSub) statusSub.textContent = "Đăng nhập để đồng bộ yêu thích";
      if (logoutBtn) logoutBtn.hidden = true;
    }
  }

  renderUserUI();

  openModalBtn?.addEventListener("click", () => {
    if (accMenu) accMenu.hidden = true;
    authModal?.showModal();
  });

  closeModalBtn?.addEventListener("click", () => authModal?.close());
  cancelModalBtn?.addEventListener("click", () => authModal?.close());

  tabLogin?.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister?.classList.remove("active");
    document.getElementById("modal-auth-title").textContent = "Đăng nhập NexPlay";
    document.getElementById("submit-auth-btn").textContent = "Đăng nhập";
  });

  tabRegister?.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin?.classList.remove("active");
    document.getElementById("modal-auth-title").textContent = "Đăng ký tài khoản";
    document.getElementById("submit-auth-btn").textContent = "Tạo tài khoản";
  });

  authForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    if (email) {
      localStorage.setItem("nexplay_user", email);
      renderUserUI();
      authModal?.close();
    }
  });

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("nexplay_user");
    renderUserUI();
    if (accMenu) accMenu.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", initHeaderAndAuth);

const campaigns = [
  {
    id: "santunan",
    category: "Santunan Yatim",
    title: "Santunan Untuk Mereka",
    summary: "Amanahmu sudah sampai ke tangan yang tepat. Santunanmu membuat mereka tersenyum.",
    body: "Amanahmu kami antar sendiri, dari pintu ke pintu. Saat tim berkunjung ke rumah Siti Maemunah di Pegambiran, bingkisan merah berisi kebutuhan pokok kami serahkan untuk anaknya yang berkebutuhan khusus — ditemani senyum dan doa sang ibu yang tak pernah putus. Tidak ada perantara dan tidak ada potongan: setiap amplop, bingkisan, dan bantuan pendidikan sampai ke tangan anak yatim serta keluarga dhuafa binaan Yayasan Canapena di Kota Cirebon.",
    quote: "Menyantuni yatim, dekat dengan Rasulullah di surga. Amin, moga apa yang kita berikan bermanfaat bagi penerima dan juga bagi para donasi.",
    image: "assets/santunan-mereka.jpg"
  },
  {
    id: "subuh",
    category: "Sedekah Subuh",
    title: "Dahsyatnya Sedekah Subuh",
    summary: "Mari berbagi keberkahan di hari yang mulia ini.",
    body: "Pagi adalah waktu paling ringan untuk berbagi. Dari sedekah subuh yang terkumpul, kami menyiapkan buku, alat tulis, dan bekal untuk kegiatan literasi pagi bersama adik-adik di Pegambiran — mereka datang sendiri, duduk di tikar, membuka buku bergambar, lalu belajar mengaji bersama pendamping yayasan. Sedekah kecil di pagi hari menjadi cahaya besar bagi anak-anak yang membutuhkan. Salurkan sedekah Anda melalui rekening resmi Bank BJB Yayasan Canapena atau QRIS, lalu konfirmasi melalui WhatsApp tim kami.",
    quote: "Mari berbagi keberkahan di hari yang mulia ini.",
    image: "assets/santunan-1.jpg"
  },
  {
    id: "jumat",
    category: "Jumat Berkah",
    title: "Jumat Berkah, Hadirkan Senyum, Tumbuhkan Harapan",
    summary: "Sedikit kepedulian dari kita, bisa menjadi harapan besar bagi mereka.",
    body: "Setiap Jumat, dapur Rumah Makan Dewi Az Zahra memasak untuk adik-adik yatim dan kaum dhuafa. Tikar digelar di kolong flyover, satu per satu piring nasi hangat disajikan — 1 piring nasi berarti 1 senyum mereka. Setelah makan, anak-anak diajak Maghrib Mengaji di sekretariat yayasan. Bantuan Anda menjadi nasi, lauk, dan rasa aman yang datang setiap pekan tanpa menunggu diminta. Hadirkan senyum mereka dan tumbuhkan harapan baru lewat kepedulian yang sederhana namun terus berlanjut.",
    quote: "#JumatBerkah #PeduliYatim #Canapena #PeduliDanTerpercaya",
    image: "assets/santunan-2.jpg"
  },
  {
    id: "maghrib",
    category: "Pendidikan",
    title: "Gerakan Maghrib Mengaji",
    summary: "Program utama yayasan: mengaji bersama selepas Maghrib untuk anak dan keluarga.",
    body: "Selepas Maghrib, ruang Sekretariat YASCANAPENA di Pegambiran berubah menjadi kelas mengaji. Anak-anak datang membawa buku, duduk melingkar, dan bergantian membaca Al-Qur'an didampingi ustadzah; di teras, remaja yayasan berlatih hadrah untuk mengiringi kegiatan. Dukungan Anda membantu menyediakan tempat, buku, alat, dan konsumsi bagi peserta, serta pendampingan berkelanjutan bagi anak-anak yatim binaan kami.",
    quote: "Mengaji, berbagi, dan saling menjaga.",
    image: "assets/santunan-3.jpg"
  }
];

const screenInfo = {
  "screen-beranda": ["Canapena", "Tunaikan sedekah dalam satu aplikasi"],
  "screen-program": ["Program & Campaign", "Pilih kepedulian yang dekat di hati Anda"],
  "screen-sedekah": ["Sedekah & Santunan", "BJB 0151.8092.94100 · YASCANAPENA"],
  "screen-profil": ["Profil Yayasan", "YASCANAPENA · Kota Cirebon"],
  "screen-detail": ["Detail Program", "Yayasan Canapena"]
};

let currentScreen = "screen-beranda";
let previousScreen = "screen-beranda";
let activeFilter = "semua";
let bannerIndex = 0;

function cardMarkup(item) {
  return `
    <button class="campaign-card" type="button" data-open="${item.id}">
      <div class="card-image">
        <img src="${item.image}" alt="Dokumentasi ${item.title}" loading="lazy" onerror="this.style.display='none'">
        <div class="image-fallback" aria-hidden="true"><span>✦</span><small>Canapena · Cirebon</small></div>
      </div>
      <div class="card-body">
        <span class="card-tag">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="card-foot"><span>BJB 0151.8092.94100</span><b>›</b></div>
      </div>
    </button>
  `;
}

function filteredCampaigns(query) {
  const q = (query || "").trim().toLowerCase();
  return campaigns.filter((item) => {
    const matchFilter = activeFilter === "semua" || item.category === activeFilter;
    const matchQuery = !q || (item.title + " " + item.summary + " " + item.category).toLowerCase().includes(q);
    return matchFilter && matchQuery;
  });
}

function renderCards() {
  const homeQuery = document.getElementById("campaignSearch")?.value || "";
  const programQuery = document.getElementById("programSearch")?.value || "";
  const home = document.getElementById("homeCampaigns");
  const program = document.getElementById("programList");
  if (home) home.innerHTML = filteredCampaigns(homeQuery).slice(0, 3).map(cardMarkup).join("");
  if (program) program.innerHTML = filteredCampaigns(programQuery).map(cardMarkup).join("");
}

function showScreen(id) {
  const target = document.getElementById(id);
  if (!target) return;
  if (currentScreen !== id && id !== "screen-detail") previousScreen = id;

  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.getAttribute("data-go") === id);
  });

  const info = screenInfo[id] || screenInfo["screen-beranda"];
  document.getElementById("headerTitle").textContent = info[0];
  document.getElementById("headerSubtitle").textContent = info[1];
  document.getElementById("backBtn").hidden = id !== "screen-detail";
  currentScreen = id;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCampaign(id) {
  const item = campaigns.find((campaign) => campaign.id === id);
  if (!item) return;
  document.getElementById("detailCategory").textContent = item.category;
  document.getElementById("detailTitle").textContent = item.title;
  document.getElementById("detailSummary").textContent = item.summary;
  document.getElementById("detailBody").textContent = item.body;
  document.getElementById("detailQuote").textContent = item.quote;
  document.getElementById("detailImage").src = item.image;
  document.getElementById("detailImage").style.display = "block";
  document.getElementById("detailBody").classList.remove("expanded");
  document.getElementById("readMoreBtn").textContent = "Baca Selengkapnya";
  showScreen("screen-detail");
}

function setupChips() {
  document.querySelectorAll(".chips").forEach((group) => {
    group.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      activeFilter = chip.getAttribute("data-filter");
      document.querySelectorAll(".chip").forEach((button) => {
        button.classList.toggle("active", button === chip);
      });
      renderCards();
    });
  });
}

function setupBanner() {
  const track = document.getElementById("bannerTrack");
  const dots = document.querySelectorAll("#bannerDots .dot");
  if (!track) return;
  const update = () => {
    track.style.transform = `translateX(-${bannerIndex * 100}%)`;
    dots.forEach((dot, index) => dot.classList.toggle("active", index === bannerIndex));
  };
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      bannerIndex = Number(dot.getAttribute("data-index"));
      update();
    });
  });
  window.setInterval(() => {
    bannerIndex = (bannerIndex + 1) % 3;
    update();
  }, 5000);
}

function setupDelegatedClicks() {
  document.addEventListener("click", (event) => {
    const go = event.target.closest("[data-go]");
    if (go) { showScreen(go.getAttribute("data-go")); return; }
    const open = event.target.closest("[data-open]");
    if (open) { openCampaign(open.getAttribute("data-open")); return; }
    const copy = event.target.closest("[data-copy]");
    if (copy) {
      const original = copy.textContent;
      navigator.clipboard?.writeText(copy.getAttribute("data-copy")).then(
        () => { copy.textContent = "Tersalin ✓"; window.setTimeout(() => { copy.textContent = original; }, 2000); },
        () => { copy.textContent = "0151809294100"; window.setTimeout(() => { copy.textContent = original; }, 2000); }
      );
    }
  });
}

function setupMisc() {
  document.getElementById("backBtn")?.addEventListener("click", () => showScreen(previousScreen));
  document.getElementById("searchBtn")?.addEventListener("click", () => document.getElementById("campaignSearch")?.focus());
  document.getElementById("campaignSearch")?.addEventListener("input", renderCards);
  document.getElementById("programSearch")?.addEventListener("input", renderCards);
  document.getElementById("readMoreBtn")?.addEventListener("click", (event) => {
    const body = document.getElementById("detailBody");
    const expanded = body.classList.toggle("expanded");
    event.currentTarget.textContent = expanded ? "Tutup" : "Baca Selengkapnya";
  });
  document.getElementById("shareBtn")?.addEventListener("click", async () => {
    const data = { title: "Yayasan Canapena", text: "Tunaikan sedekah dalam satu aplikasi.", url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* dibatalkan */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      event.currentTarget?.setAttribute("aria-label", "Tautan tersalin");
    }
  });
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

renderCards();
setupChips();
setupBanner();
setupDelegatedClicks();
setupMisc();

const fallbackCampaigns = [
  {
    id: "santunan",
    category: "Santunan Yatim",
    title: "Santunan Untuk Mereka",
    summary: "Amanahmu sudah sampai ke tangan yang tepat. Santunanmu membuat mereka tersenyum.",
    body: "Amanahmu kami antar sendiri, dari pintu ke pintu. Tim Canapena berkunjung ke rumah salah satu keluarga binaan di Pegambiran dan menyerahkan bingkisan untuk anak-anak di rumah tersebut. Kunjungan seperti ini menjadi cara kami memastikan bantuan benar-benar sampai, sekaligus menjaga silaturahmi dengan keluarga penerima. Setiap amplop, bingkisan, dan bantuan pendidikan disalurkan untuk anak yatim serta keluarga dhuafa binaan Yayasan Canapena di Kota Cirebon.",
    quote: "Menyantuni yatim, dekat dengan Rasulullah di surga. Amin, moga apa yang kita berikan bermanfaat bagi penerima dan juga bagi para donasi.",
    image: "assets/santunan-mereka.jpg"
  },
  {
    id: "subuh",
    category: "Sedekah Subuh",
    title: "Dahsyatnya Sedekah Subuh",
    summary: "Mari berbagi keberkahan di hari yang mulia ini.",
    body: "Pagi adalah waktu paling ringan untuk berbagi. Dari sedekah subuh yang terkumpul, kami menyiapkan buku bacaan untuk kegiatan literasi pagi bersama adik-adik di Pegambiran — mereka datang sendiri, duduk di tikar, dan membuka buku bersama pendamping yayasan. Sedekah kecil di pagi hari menjadi cahaya besar bagi anak-anak yang membutuhkan. Salurkan sedekah Anda melalui rekening resmi Bank BJB Yayasan Canapena atau QRIS, lalu konfirmasi melalui WhatsApp tim kami.",
    quote: "Mari berbagi keberkahan di hari yang mulia ini.",
    image: "assets/santunan-1.jpg"
  },
  {
    id: "jumat",
    category: "Jumat Berkah",
    title: "Jumat Berkah, Hadirkan Senyum, Tumbuhkan Harapan",
    summary: "Sedikit kepedulian dari kita, bisa menjadi harapan besar bagi mereka.",
    body: "Pada program Jumat Berkah, adik-adik yatim dan kaum dhuafa diajak makan bersama di depan Rumah Makan Dewi Az Zahra. Tikar digelar, satu per satu piring nasi hangat disajikan — 1 piring nasi berarti 1 senyum mereka. Setelah makan, anak-anak melanjutkan kegiatan Maghrib Mengaji di sekretariat yayasan. Bantuan Anda menjadi nasi, lauk, dan rasa aman yang datang setiap pekan tanpa menunggu diminta. Hadirkan senyum mereka dan tumbuhkan harapan baru lewat kepedulian yang sederhana namun terus berlanjut.",
    quote: "#JumatBerkah #PeduliYatim #Canapena #PeduliDanTerpercaya",
    image: "assets/santunan-2.jpg"
  },
  {
    id: "maghrib",
    category: "Pendidikan",
    title: "Gerakan Maghrib Mengaji",
    summary: "Program utama yayasan: mengaji bersama selepas Maghrib untuk anak dan keluarga.",
    body: "Selepas Maghrib, ruang Sekretariat YASCANAPENA di Pegambiran berubah menjadi kelas mengaji. Anak-anak datang membawa buku, duduk melingkar, dan bergantian membaca Al-Qur'an bersama pendamping yayasan, sementara para remaja berlatih hadrah dengan rebana. Dukungan Anda membantu menyediakan tempat, buku, alat, dan konsumsi bagi peserta, serta pendampingan berkelanjutan bagi anak-anak yatim binaan kami.",
    quote: "Mengaji, berbagi, dan saling menjaga.",
    image: "assets/santunan-3.jpg"
  }
];

let campaigns = [...fallbackCampaigns];
const SARANG_API = "https://sarang-semut-webapp-p35x0b.freebuff.site";
const sarangProjects = [];
let currentCampaignId = null;

async function loadSarangCampaigns() {
  try {
    const res = await fetch(`${SARANG_API}/api/public/websites/canapena.lokal.or.id/projects`, {
      headers: { accept: "application/json" }
    });
    if (!res.ok) return;
    const payload = await res.json();
    const items = Array.isArray(payload.items) ? payload.items : [];
    sarangProjects.length = 0;
    sarangProjects.push(...items);
    const dynamic = items.map((project) => {
      const target = Number(project.funding_target || project.budget_total || 0);
      const raised = Number(project.funding_raised || 0);
      const pct = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;
      return {
        id: `sarang-${project.id}`,
        projectId: project.id,
        category: project.project_type ? project.project_type.replace(/_/g, " ").toUpperCase() : "CROWDFUNDING",
        title: project.title || "Program Koloni Canapena",
        summary: project.description || `Target Rp ${target.toLocaleString("id-ID")}`,
        body: project.description || "Program ini dikelola Koloni Canapena melalui Sarang Semut.",
        quote: `Terkumpul Rp ${raised.toLocaleString("id-ID")} dari target Rp ${target.toLocaleString("id-ID")} (${pct}%).`,
        image: project.cover_image_url || "assets/santunan-mereka.jpg",
        rab: project.rab || [],
        milestones: project.milestones || [],
        budgetTotal: Number(project.budget_total || 0),
        fundingTarget: Number(project.funding_target || 0),
        fundingRaised: Number(project.funding_raised || 0),
      };
    });
    if (dynamic.length) campaigns = dynamic;
    renderCards();
  } catch {
    // Situs tetap menampilkan program statis bila API belum dapat dihubungi.
  }
}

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

function formatRupiah(value) {
  return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
}

function renderRab(item) {
  const container = document.getElementById("detailRab");
  if (!container) return;
  const rows = Array.isArray(item?.rab) ? item.rab : [];
  const budgetTotal = Number(item?.budgetTotal || 0);
  const fundingTarget = Number(item?.fundingTarget || 0);
  const fundingRaised = Number(item?.fundingRaised || 0);
  const target = fundingTarget || budgetTotal;
  const pct = target > 0 ? Math.min(100, Math.round((fundingRaised / target) * 100)) : 0;
  let html = "";
  if (rows.length) {
    html += '<div class="rab-list">';
    for (const row of rows) {
      const qty = Number(row.qty || 0);
      const unit = Number(row.unit_cost || 0);
      const subtotal = qty * unit;
      html += `<div class="rab-row"><span>${row.name || "Item"}</span><span>${qty} × ${formatRupiah(unit)} = ${formatRupiah(subtotal)}</span></div>`;
    }
    html += "</div>";
  } else {
    html += '<p class="rab-empty">Belum ada rincian RAB untuk program ini.</p>';
  }
  if (budgetTotal > 0 || target > 0) {
    html += `<div class="rab-total">Total RAB: ${formatRupiah(budgetTotal || target)} · Target: ${formatRupiah(target)} · Terkumpul: ${formatRupiah(fundingRaised)} (${pct}%)</div>`;
  }
  container.innerHTML = html;
}

function renderMilestones(item) {
  const container = document.getElementById("detailMilestones");
  if (!container) return;
  const milestones = Array.isArray(item?.milestones) ? item.milestones : [];
  if (!milestones.length) {
    container.innerHTML = '<p class="milestone-empty">Belum ada milestone untuk program ini.</p>';
    return;
  }
  container.innerHTML = '<div class="milestone-list">' + milestones.map((milestone) => {
    const title = milestone.title || milestone.name || "Milestone";
    const done = milestone.status === "done" || milestone.done === true;
    return `<div class="milestone-row ${done ? "done" : ""}"><span class="milestone-mark">${done ? "✓" : "○"}</span><span>${title}</span></div>`;
  }).join("") + "</div>";
}

function openCampaign(id) {
  currentCampaignId = id;
  const item = campaigns.find((campaign) => campaign.id === id);
  if (!item) return;
  document.getElementById("detailCategory").textContent = item.category;
  document.getElementById("detailTitle").textContent = item.title;
  document.getElementById("detailSummary").textContent = item.summary;
  document.getElementById("detailBody").textContent = item.body;
  document.getElementById("detailQuote").textContent = item.quote;
  renderRab(item);
  renderMilestones(item);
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
loadSarangCampaigns();
setupChips();
setupBanner();
setupDelegatedClicks();
setupMisc();

function openDonationModal(projectId) {
  const modal = document.getElementById("donationModal");
  const select = document.getElementById("donationProject");
  if (!modal || !select) return;
  select.innerHTML = "";
  if (!sarangProjects.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Belum ada program donasi aktif";
    select.appendChild(option);
    select.disabled = true;
  } else {
    select.disabled = false;
    for (const project of sarangProjects) {
      const option = document.createElement("option");
      option.value = String(project.id);
      option.textContent = project.title || `Program ${project.id}`;
      select.appendChild(option);
    }
    if (projectId) {
      const matched = sarangProjects.find((project) => Number(project.id) === Number(projectId));
      if (matched) select.value = String(matched.id);
    }
  }
  const status = document.getElementById("donationStatus");
  if (status) { status.textContent = ""; status.className = "form-status"; }
  modal.hidden = false;
}

function closeDonationModal() {
  const modal = document.getElementById("donationModal");
  if (modal) modal.hidden = true;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function submitDonation(event) {
  event.preventDefault();
  const status = document.getElementById("donationStatus");
  const button = document.getElementById("submitDonationBtn");
  const project = document.getElementById("donationProject");
  const amount = document.getElementById("donationAmount");
  const name = document.getElementById("donationName");
  const fileInput = document.getElementById("donationProof");
  const file = fileInput?.files?.[0];
  if (!file) {
    if (status) { status.textContent = "Bukti transfer wajib diunggah."; status.className = "form-status error"; }
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    if (status) { status.textContent = "Ukuran bukti maksimal 5 MB."; status.className = "form-status error"; }
    return;
  }
  if (button) button.disabled = true;
  if (status) { status.textContent = "Mengirim donasi..."; status.className = "form-status"; }
  try {
    const proof = await readFileAsBase64(file);
    const payload = {
      project_id: Number(project.value),
      amount: Number(amount.value),
      donor_name: name.value.trim(),
      donor_email: document.getElementById("donationEmail").value.trim(),
      donor_phone: document.getElementById("donationPhone").value.trim(),
      is_anonymous: document.getElementById("donationAnonymous").checked,
      transfer_ref: document.getElementById("donationRef").value.trim(),
      message: document.getElementById("donationMessage").value.trim(),
      proof,
      proof_name: file.name,
      proof_type: file.type,
      external_ref: `web-${Date.now()}-${Math.random().toString(36).slice(2)}`
    };
    const response = await fetch(`${SARANG_API}/api/public/websites/canapena.lokal.or.id/donations`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.detail || result.title || "Donasi belum dapat dicatat.");
    }
    if (status) {
      status.textContent = `Donasi ${result.donation?.name || ""} tercatat. Tim Canapena akan memverifikasi bukti transfer Anda.`;
      status.className = "form-status success";
    }
    document.getElementById("donationForm")?.reset();
  } catch (error) {
    if (status) {
      status.textContent = error.message || "Donasi gagal dikirim.";
      status.className = "form-status error";
    }
  } finally {
    if (button) button.disabled = false;
  }
}

function setupDonation() {
  document.getElementById("openDonationFromDetail")?.addEventListener("click", () => {
    const campaign = campaigns.find((item) => item.id === currentCampaignId);
    openDonationModal(campaign?.projectId);
  });
  document.getElementById("closeDonationBtn")?.addEventListener("click", closeDonationModal);
  document.getElementById("donationModal")?.addEventListener("click", (event) => {
    if (event.target.id === "donationModal") closeDonationModal();
  });
  document.getElementById("donationForm")?.addEventListener("submit", submitDonation);
}

setupDonation();

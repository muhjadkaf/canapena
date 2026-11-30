// Campaign yayasan. Program utama "Gerakan Maghrib Mengaji" dan sorotan
// "Santunan Untuk Mereka" juga ditampilkan langsung di index.html.
const campaigns = [
  {
    category: "Santunan Yatim",
    title: "Santunan Untuk Mereka",
    summary: "Amanahmu sudah sampai ke tangan yang tepat. Santunanmu membuat mereka tersenyum — mereka pegang sendiri amplop dan bingkisannya.",
    target: "BJB 0151.8092.94100",
    status: "Berjalan",
    sample: false
  },
  {
    category: "Sedekah Subuh",
    title: "Berbagi di Pagi yang Mulia",
    summary: "Barangsiapa yang bersedekah di pagi hari, maka Allah akan menjauhkannya dari keburukan yang turun dari langit pada hari itu.",
    target: "Setiap pagi",
    status: "Berjalan",
    sample: false
  },
  {
    category: "Jumat Berkah",
    title: "Jumat Berkah, Hadirkan Senyum, Tumbuhkan Harapan",
    summary: "Mari berbagi kebahagiaan bersama anak-anak yatim binaan Yayasan Canapena. Sedikit kepedulian dari kita, bisa menjadi harapan besar bagi mereka.",
    target: "Setiap hari Jumat",
    status: "Berjalan",
    sample: false
  }
];

function renderCampaigns() {
  const grid = document.getElementById("campaignGrid");
  if (!grid) return;

  grid.innerHTML = campaigns.map((item) => `
    <article class="card campaign-card reveal">
      <div class="campaign-top">
        <span class="tag">${item.category}</span>
        ${item.sample ? '<span class="tag tag-sample">Contoh</span>' : ""}
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="campaign-meta">
        <span>${item.target}</span>
        <span>${item.status}</span>
      </div>
      <a class="campaign-link" href="#sedekah">Dukung program ini →</a>
    </article>
  `).join("");
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu");
    }
  });
}

function setupCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = "Tersalin ✓";
      } catch {
        button.textContent = "Salin: " + value;
      }
      window.setTimeout(() => { button.textContent = original; }, 2200);
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

renderCampaigns();
setupNav();
setupCopyButtons();
setupReveal();

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

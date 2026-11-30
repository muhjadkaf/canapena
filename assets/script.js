// Data campaign. Ganti seluruh isi array ini dengan campaign asli setelah contoh dikirim.
// Format setiap item: { category, title, summary, target, status, sample }
const campaigns = [
  {
    category: "Pendidikan",
    title: "Contoh Campaign 1",
    summary: "Isi dengan ringkasan singkat campaign: kebutuhan apa yang dipenuhi, siapa yang terbantu, dan seperti apa dampaknya.",
    target: "Target: menyesuaikan",
    status: "Akan diumumkan",
    sample: true
  },
  {
    category: "Kesehatan",
    title: "Contoh Campaign 2",
    summary: "Isi dengan ringkasan singkat campaign: kebutuhan apa yang dipenuhi, siapa yang terbantu, dan seperti apa dampaknya.",
    target: "Target: menyesuaikan",
    status: "Akan diumumkan",
    sample: true
  },
  {
    category: "Kesejahteraan",
    title: "Contoh Campaign 3",
    summary: "Isi dengan ringkasan singkat campaign: kebutuhan apa yang dipenuhi, siapa yang terbantu, dan seperti apa dampaknya.",
    target: "Target: menyesuaikan",
    status: "Akan diumumkan",
    sample: true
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
      <a class="campaign-link" href="#donasi">Dukung program ini →</a>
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
setupReveal();

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

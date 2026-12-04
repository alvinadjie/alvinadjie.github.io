const PROJECTS = [
  { name: "YKP BRI", scope: "Odoo 19 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-modern"] },
  { name: "Jaya Abadi Group", scope: "Migrate Odoo 16 EE to Odoo 19 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-modern"] },
  { name: "Northeast HK", scope: "Implementation Odoo 17 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-modern"] },
  { name: "Lavalen", scope: "Odoo 17 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-modern"] },
  { name: "PT Ekatama Citra Sukses", scope: "Odoo 17 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-modern"] },
  { name: "PT Indo Internet TBK", scope: "Odoo 14 EE", period: "2025 – Now", org: "Goja Solutions", categories: ["odoo-mid"] },

  { name: "Japfa Comfeed", scope: "Odoo 19 Technical Training", period: "Freelance", org: "Freelance", categories: ["odoo-modern", "mentor"] },
  { name: "PT Thomas Maritim", scope: "Odoo 17 EE Implementation", period: "Freelance", org: "Freelance", categories: ["odoo-modern"] },
  { name: "PLJ Indonesia", scope: "Odoo 14 Implementation", period: "Freelance", org: "Freelance", categories: ["odoo-mid"] },
  { name: "Pusdiklatkar DKI Jakarta", scope: "Odoo 14 Implementation", period: "Freelance", org: "Freelance", categories: ["odoo-mid"] },

  { name: "Bootcamp Kampus Merdeka", scope: "Student Mentor — Data Science Class", period: "Feb – Jul 2024", org: "MIKTI", categories: ["mentor"] },
  { name: "Digital Edge Hongkong", scope: "Odoo 14E Implementation", period: "2022", org: "Nurosoft Consulting", categories: ["odoo-mid", "lead"] },

  { name: "Aeon DSPT Japan", scope: "Odoo 13E", period: "Jan 2022", org: "Portcities", categories: ["odoo-mid"] },
  { name: "Floveyor Australia", scope: "Odoo 14E", period: "Jan 2021", org: "Portcities", categories: ["odoo-mid"] },
  { name: "Surya Bumi Permata", scope: "Technical Leader", period: "Mar 2020", org: "Portcities", categories: ["lead"] },
  { name: "Bina Busana Internusa", scope: "Odoo 12 Community Implementation", period: "Jan 2020", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "GBC Engineering Vietnam", scope: "Technical Leader", period: "Jan 2020", org: "Portcities", categories: ["lead"] },
  { name: "PT SanQua Multi Internasional", scope: "Odoo 13 Implementation", period: "Oct 2019", org: "Portcities", categories: ["odoo-mid"] },
  { name: "PT Yellu Mutiara", scope: "Odoo 12 E Implementation", period: "Sep 2019", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "NEST Family Reflexology & Spa", scope: "Odoo 11 CE POS Implementation", period: "Apr 2019", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "PT. Daese Garmin", scope: "Odoo 12 Enterprise Implementation", period: "Mar 2019", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "PT. PMKI", scope: "Technical Leader — Odoo 12 E", period: "Mar 2019", org: "Portcities", categories: ["odoo-legacy", "lead"] },
  { name: "Nailtural Spa Hong Kong", scope: "Technical Leader — ERP Project", period: "Feb 2019", org: "Portcities", categories: ["lead"] },
  { name: "Tempo Scan Pacific", scope: "Odoo 12 Implementation", period: "Nov 2018", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "Jasutra Motor", scope: "ERP Project", period: "Nov 2018", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "Dwi Putra Perkasa (Sritex Group)", scope: "ERP Project", period: "Sep 2018", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "AEON Malaysia", scope: "Intranet App", period: "Jul 2018", org: "Portcities", categories: ["odoo-legacy"] },
  { name: "Paragon Technology and Innovation", scope: "Odoo 9 C Purchase + Accounting", period: "Nov 2017 – Jul 2019", org: "Portcities", categories: ["odoo-legacy"] }
];

const I18N = {
  en: {
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.pdf": "PDF",
    "hero.role": "Senior Software Engineer — Odoo ERP",
    "hero.summary":
      "Software engineer based in Indonesia with experience since 2017 building, migrating, and leading Odoo ERP implementations (v9 to v19 Enterprise & Community) for companies across Indonesia, Hong Kong, Japan, Australia, Vietnam, and Malaysia.",
    "meta.current": "Current",
    "meta.location": "Nationality",
    "meta.phone": "Phone",
    "exp.title": "Experience",
    "proj.title": "Project Index",
    "col.period": "Period",
    "col.client": "Client / Project",
    "col.scope": "Scope",
    "col.company": "Company",
    "skills.title": "Skills",
    "skills.prog": "Programming",
    "skills.db": "Database",
    "skills.os": "Operating System",
    "skills.software": "Software",
    "skills.lang": "Languages",
    "contact.title": "Contact",
    "contact.desc":
      "Open to Odoo ERP consulting, version migration, enterprise implementation, and technical training."
  },
  id: {
    "nav.experience": "Pengalaman",
    "nav.projects": "Proyek",
    "nav.skills": "Keahlian",
    "nav.contact": "Kontak",
    "nav.pdf": "PDF",
    "hero.role": "Senior Software Engineer — Odoo ERP",
    "hero.summary":
      "Software engineer berbasis di Indonesia dengan pengalaman sejak 2017 dalam membangun, memigrasi, dan memimpin implementasi Odoo ERP (v9 hingga v19 Enterprise & Community) untuk perusahaan di Indonesia, Hong Kong, Jepang, Australia, Vietnam, dan Malaysia.",
    "meta.current": "Saat Ini",
    "meta.location": "Kewarganegaraan",
    "meta.phone": "Telepon",
    "exp.title": "Pengalaman Kerja",
    "proj.title": "Daftar Proyek",
    "col.period": "Periode",
    "col.client": "Klien / Proyek",
    "col.scope": "Cakupan",
    "col.company": "Perusahaan",
    "skills.title": "Keahlian",
    "skills.prog": "Pemrograman",
    "skills.db": "Basis Data",
    "skills.os": "Sistem Operasi",
    "skills.software": "Perangkat Lunak",
    "skills.lang": "Bahasa",
    "contact.title": "Kontak",
    "contact.desc":
      "Terbuka untuk konsultasi Odoo ERP, migrasi versi, implementasi enterprise, dan pelatihan teknis."
  }
};

function renderProjects(filter = "all") {
  const tbody = document.getElementById("projectRows");
  if (!tbody) return;

  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((item) => item.categories.includes(filter));

  tbody.innerHTML = list
    .map(
      (p) => `
      <tr>
        <td class="col-period">${p.period}</td>
        <td class="col-client">${p.name}</td>
        <td class="col-scope">${p.scope}</td>
        <td class="col-company">${p.org}</td>
      </tr>
    `
    )
    .join("");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "en" ? "ID" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  localStorage.setItem("cv_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const countEl = document.getElementById("projectCount");
  if (countEl) countEl.textContent = String(PROJECTS.length);

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProjects("all");

  const savedLang = localStorage.getItem("cv_lang") || "en";
  applyLanguage(savedLang);

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderProjects(tab.dataset.filter || "all");
    });
  });

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = document.documentElement.lang || "en";
      applyLanguage(current === "en" ? "id" : "en");
    });
  }

  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  document.querySelectorAll(".copy-link").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");
  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
});

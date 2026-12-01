// Интерактивность сайта мастера маникюра Дарьи Бакалдиной

const CONTACT_ENDPOINTS = {
  phoneDigits: "79616850417",
  // Ник Telegram без @ для автоподстановки текста в строку ввода
  telegramUsername: "melll134",
  instagramUrl: "https://www.instagram.com/volgograd_art_nail/",
};

const PROJECTS_DATA = {
  "milk-foil": {
    year: "Форма: миндаль",
    role: "Нюд и поталь",
    title: "Молочная база с поталью",
    image: "assets/work-4.jpg",
    imageAlt: "Молочный глянцевый маникюр миндалевидной формы с акцентом потали",
    description:
      "Плавный овал, выравнивание полупрозрачным кремовым слоем и серебристый штрих. Универсальный вариант для будней и особых событий.",
    highlights: ["Аппаратная обработка", "Выравнивание", "Кремовый гель", "Серебро"],
  },
  "lavender-art": {
    year: "Финиш: матовый",
    role: "Художественная роспись",
    title: "Сиреневая графика",
    image: "assets/work-1.jpg",
    imageAlt: "Лавандовый матовый маникюр с художественной росписью и точками",
    description:
      "Нежный лавандовый оттенок под бархатистым топом в сочетании с ручной ботаникой, линиями и лёгкими точками.",
    highlights: ["Вельветовый топ", "Тонкая кисть", "Укрепление", "Микс текстур"],
  },
  "pink-glitter": {
    year: "Длина: короткая",
    role: "Пудра и шиммер",
    title: "Пыльная роза и шампань",
    image: "assets/work-2.jpg",
    imageAlt: "Короткий матовый пыльно-розовый маникюр с золотым глиттером",
    description:
      "Спокойный пудровый цвет на практичной длине, дополненный плотными золотистыми блёстками на акцентных пальцах.",
    highlights: ["Комфортный срез", "Пудровый тон", "Золотой глиттер", "Стойкий слой"],
  },
  "crimson-matte": {
    year: "Стиль: монохром",
    role: "Вечерняя классика",
    title: "Алый монохром",
    image: "assets/work-3.jpg",
    imageAlt: "Красный матовый однотонный маникюр на коротких ногтях",
    description:
      "Насыщенный красный пигмент под мягким бархатным финишем с проработкой боковых пазух и заведением цвета максимально близко к коже.",
    highlights: ["Глубокая очистка", "Под кутикулу", "Матовый эффект", "Чёткий контур"],
  },
};

const STORAGE_KEYS = {
  theme: "db_theme",
  name: "db_client_name",
  date: "db_client_date",
};

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    if (value) {
      window.localStorage.setItem(key, value);
    } else {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Игнорируем ограничения приватного режима браузера
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initScrollReveal();
  initPortfolioFilter();
  initProjectModal();
  initCopyButtons();
  initBookingWidget();
  initYear();
});

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const getPreferredTheme = () => {
    const saved = readStorage(STORAGE_KEYS.theme);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (toggleBtn) {
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      toggleBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
      toggleBtn.setAttribute("title", isDark ? "Светлая тема" : "Тёмная тема");
    }
  };

  applyTheme(getPreferredTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      writeStorage(STORAGE_KEYS.theme, next);
    });
  }
}

function initYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initMobileMenu() {
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!burger || !mobileMenu) return;

  const toggleMenu = (open) => {
    const isOpen = typeof open === "boolean" ? open : mobileMenu.hasAttribute("hidden");
    if (isOpen) {
      mobileMenu.removeAttribute("hidden");
      burger.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.setAttribute("hidden", "");
      burger.setAttribute("aria-expanded", "false");
    }
  };

  burger.addEventListener("click", () => toggleMenu());
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const revealAllInView = () => {
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60 && rect.bottom > -40) {
        el.classList.add("is-visible");
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
  revealAllInView();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        target.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      }
    });
  });
}

function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = category === "all" || categories.includes(category);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const mediaWrap = document.getElementById("modal-media");
  const closeBtn = document.getElementById("modal-close");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const counterEl = document.getElementById("modal-counter");
  const modalImage = document.getElementById("modal-image");
  const modalYear = document.getElementById("modal-year");
  const modalRole = document.getElementById("modal-role");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-description");
  const modalHighlights = document.getElementById("modal-highlights");
  const cards = Array.from(document.querySelectorAll(".project-card"));

  if (!modal || !closeBtn) return;

  let lastTrigger = null;
  let activeIds = [];
  let currentIndex = 0;
  let touchStartX = 0;

  const getVisibleIds = () =>
    cards
      .filter((card) => !card.classList.contains("is-hidden"))
      .map((card) => card.dataset.projectId)
      .filter((id) => Boolean(PROJECTS_DATA[id]));

  const renderProject = (projectId) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalYear.textContent = data.year;
    modalRole.textContent = data.role;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      modalHighlights.appendChild(tag);
    });

    if (counterEl && activeIds.length > 0) {
      const num = String(currentIndex + 1).padStart(2, "0");
      const total = String(activeIds.length).padStart(2, "0");
      counterEl.textContent = `${num} / ${total}`;
    }

    const single = activeIds.length <= 1;
    if (prevBtn) prevBtn.hidden = single;
    if (nextBtn) nextBtn.hidden = single;
  };

  const stepProject = (delta) => {
    if (activeIds.length <= 1) return;
    currentIndex = (currentIndex + delta + activeIds.length) % activeIds.length;
    renderProject(activeIds[currentIndex]);
  };

  const openModal = (projectId, trigger) => {
    if (!PROJECTS_DATA[projectId]) return;

    lastTrigger = trigger;
    activeIds = getVisibleIds();
    const foundIndex = activeIds.indexOf(projectId);
    currentIndex = foundIndex >= 0 ? foundIndex : 0;

    renderProject(activeIds[currentIndex] || projectId);
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  cards.forEach((card) => {
    const id = card.dataset.projectId;
    card.addEventListener("click", () => openModal(id, card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(id, card);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => stepProject(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepProject(1));

  if (mediaWrap) {
    mediaWrap.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 1) {
          touchStartX = event.touches[0].clientX;
        }
      },
      { passive: true }
    );
    mediaWrap.addEventListener(
      "touchend",
      (event) => {
        if (event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          stepProject(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (modal.hasAttribute("hidden")) return;
    if (event.key === "Escape") {
      closeModal();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepProject(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepProject(1);
    }
  });
}

function initCopyButtons() {
  const buttons = document.querySelectorAll(".copy-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      await copyToClipboard(value, `Скопировано: ${value}`);
    });
  });
}

function buildBookingMessage(name, dateText) {
  const cleanName = name.trim();
  const cleanDate = dateText.trim();
  if (!cleanName) {
    return "Здравствуйте! Я Алина, хотелось бы записаться на 24.03 в 18:00.";
  }
  if (cleanDate) {
    return `Здравствуйте! Я ${cleanName}, хотелось бы записаться на ${cleanDate}.`;
  }
  return `Здравствуйте! Я ${cleanName}, хотелось бы записаться на маникюр.`;
}

function getMessengerUrl(channel, message) {
  const encoded = encodeURIComponent(message);
  if (channel === "telegram") {
    const target = CONTACT_ENDPOINTS.telegramUsername
      ? CONTACT_ENDPOINTS.telegramUsername.replace(/^@/, "")
      : `+${CONTACT_ENDPOINTS.phoneDigits}`;
    return `https://t.me/${target}?text=${encoded}`;
  }
  if (channel === "whatsapp") {
    return `https://wa.me/${CONTACT_ENDPOINTS.phoneDigits}?text=${encoded}`;
  }
  return CONTACT_ENDPOINTS.instagramUrl;
}

function initBookingWidget() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("sender-name");
  const dateInput = document.getElementById("sender-date");
  const previewEl = document.getElementById("message-preview");
  const feedback = document.getElementById("form-feedback");
  const copyBtn = document.getElementById("copy-message-btn");
  const messengerButtons = document.querySelectorAll("[data-messenger]");

  if (!form || !nameInput || !dateInput || !previewEl || !feedback) return;

  const savedName = readStorage(STORAGE_KEYS.name);
  const savedDate = readStorage(STORAGE_KEYS.date);
  if (savedName) nameInput.value = savedName;
  if (savedDate) dateInput.value = savedDate;

  const refreshPreview = () => {
    const cleanName = nameInput.value.trim();
    const cleanDate = dateInput.value.trim();
    previewEl.textContent = buildBookingMessage(nameInput.value, dateInput.value);
    writeStorage(STORAGE_KEYS.name, cleanName);
    writeStorage(STORAGE_KEYS.date, cleanDate);

    if (cleanName) {
      nameInput.classList.remove("is-invalid");
    }
    if (cleanDate) {
      dateInput.classList.remove("is-invalid");
    }
    if (cleanName && cleanDate) {
      feedback.textContent = "";
    }
  };

  const requireFields = () => {
    const name = nameInput.value.trim();
    const dateText = dateInput.value.trim();

    if (!name) {
      nameInput.classList.add("is-invalid");
      feedback.textContent = "Укажите ваше имя, это обязательное поле.";
      nameInput.focus();
      return false;
    }

    nameInput.classList.remove("is-invalid");

    if (!dateText) {
      dateInput.classList.add("is-invalid");
      feedback.textContent = "Укажите пожелания по дате, например: 24.03 в 18:00.";
      dateInput.focus();
      return false;
    }

    dateInput.classList.remove("is-invalid");
    feedback.textContent = "";
    return true;
  };

  nameInput.addEventListener("input", refreshPreview);
  dateInput.addEventListener("input", refreshPreview);
  refreshPreview();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!requireFields()) return;
    const message = buildBookingMessage(nameInput.value, dateInput.value);
    window.open(getMessengerUrl("telegram", message), "_blank", "noopener,noreferrer");
  });

  messengerButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!requireFields()) return;
      const channel = btn.dataset.messenger;
      const message = buildBookingMessage(nameInput.value, dateInput.value);
      const url = getMessengerUrl(channel, message);

      await copyToClipboard(message);
      if (channel === "instagram") {
        feedback.textContent = "Текст скопирован. Вставьте его в сообщения Instagram.";
        showToast("Текст скопирован для Instagram");
      } else {
        feedback.textContent = "Текст скопирован на случай, если мессенджер не подставит его сам.";
        showToast("Открываю мессенджер");
      }
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!requireFields()) return;
      const message = buildBookingMessage(nameInput.value, dateInput.value);
      await copyToClipboard(message, "Текст сообщения скопирован");
      feedback.textContent = "Сообщение скопировано в буфер обмена.";
    });
  }
}

async function copyToClipboard(text, toastMessage) {
  try {
    await navigator.clipboard.writeText(text);
    if (toastMessage) showToast(toastMessage);
  } catch {
    if (toastMessage) showToast(text);
  }
}

let toastTimer;
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.removeAttribute("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.setAttribute("hidden", "");
  }, 2600);
}

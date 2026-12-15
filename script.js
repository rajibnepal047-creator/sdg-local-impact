const STORAGE_KEYS = {
  favourites: "sdg3_ksb_favourites_v1",
  customRecords: "sdg3_ksb_custom_records_v1",
  theme: "sdg3_ksb_theme_v1"
};

const FALLBACK_RECORDS = [
  {
    id: "ksb-01",
    name: "Kalanki Urban Health Clinic",
    ward: "Kalanki Chowk, Kathmandu Ward 14",
    type: "Health Post",
    openHours: "10:00 AM - 5:00 PM (Sun-Fri)",
    feeRs: 0,
    lastChecked: "2026-12-10"
  },
  {
    id: "ksb-02",
    name: "Bafal Community Pharmacy",
    ward: "Bafal Pul, Kathmandu Ward 13",
    type: "Pharmacy",
    openHours: "6:30 AM - 9:30 PM (Daily)",
    feeRs: 50,
    lastChecked: "2026-12-10"
  },
  {
    id: "ksb-03",
    name: "Sitapaila Primary Health Care Center",
    ward: "Sitapaila Height, Nagarjun Ward 4",
    type: "Health Post",
    openHours: "9:00 AM - 4:00 PM (Sun-Fri)",
    feeRs: 0,
    lastChecked: "2026-12-11"
  },
  {
    id: "ksb-04",
    name: "Kalanki Highway Polyclinic",
    ward: "Kalanki Underpass, Kathmandu Ward 14",
    type: "Clinic",
    openHours: "7:00 AM - 8:00 PM (Daily)",
    feeRs: 400,
    lastChecked: "2026-12-11"
  },
  {
    id: "ksb-05",
    name: "Bafal Relief Medical & Diagnostic",
    ward: "Bafal Marg, Kathmandu Ward 13",
    type: "Clinic",
    openHours: "8:00 AM - 7:30 PM (Daily)",
    feeRs: 360,
    lastChecked: "2026-12-11"
  },
  {
    id: "ksb-06",
    name: "Sitapaila Chowk 24-Hr Chemist",
    ward: "Sitapaila Chowk, Nagarjun Ward 4",
    type: "Pharmacy",
    openHours: "24 Hours",
    feeRs: 0,
    lastChecked: "2026-12-12"
  },
  {
    id: "ksb-07",
    name: "Swayambhu-Bafal General Hospital",
    ward: "Bafal-Swayambhu Link, Ward 15",
    type: "Hospital",
    openHours: "24 Hours Emergency / OPD 8 AM - 5 PM",
    feeRs: 500,
    lastChecked: "2026-12-12"
  },
  {
    id: "ksb-08",
    name: "Kalanki Family Dental & Care",
    ward: "Kalanki Bus Park Side, Ward 14",
    type: "Clinic",
    openHours: "9:30 AM - 6:30 PM (Sun-Sat)",
    feeRs: 300,
    lastChecked: "2026-12-12"
  },
  {
    id: "ksb-09",
    name: "Nagarjun Ward 4 Health Unit",
    ward: "Sitapaila Upper Gate, Ward 4",
    type: "Health Post",
    openHours: "10:00 AM - 4:00 PM (Sun-Fri)",
    feeRs: 0,
    lastChecked: "2026-12-12"
  },
  {
    id: "ksb-10",
    name: "Bafal Lifeline Pharmacy",
    ward: "Bafal Chowk, Kathmandu Ward 13",
    type: "Pharmacy",
    openHours: "7:00 AM - 9:00 PM (Daily)",
    feeRs: 40,
    lastChecked: "2026-12-13"
  },
  {
    id: "ksb-11",
    name: "Kalanki Metro Care Clinic",
    ward: "Kalanki Ring Road, Ward 14",
    type: "Clinic",
    openHours: "8:00 AM - 8:00 PM (Daily)",
    feeRs: 450,
    lastChecked: "2026-12-13"
  },
  {
    id: "ksb-12",
    name: "Sitapaila Valley Medical Hall",
    ward: "Sitapaila Bhanjyang, Ward 4",
    type: "Pharmacy",
    openHours: "7:30 AM - 8:30 PM (Daily)",
    feeRs: 60,
    lastChecked: "2026-12-13"
  },
  {
    id: "ksb-13",
    name: "Bafal Maternal & Child Clinic",
    ward: "Bafal Tar, Kathmandu Ward 13",
    type: "Clinic",
    openHours: "9:00 AM - 5:00 PM (Sun-Fri)",
    feeRs: 250,
    lastChecked: "2026-12-13"
  },
  {
    id: "ksb-14",
    name: "Kalanki Trauma & General Hospital",
    ward: "Kalanki Main Highway, Ward 14",
    type: "Hospital",
    openHours: "24 Hours",
    feeRs: 600,
    lastChecked: "2026-12-14"
  },
  {
    id: "ksb-15",
    name: "Sitapaila Wellness & Lab Center",
    ward: "Sitapaila Pipalbot, Ward 4",
    type: "Clinic",
    openHours: "7:00 AM - 6:00 PM (Daily)",
    feeRs: 300,
    lastChecked: "2026-12-14"
  },
  {
    id: "ksb-16",
    name: "Bafal Ward 13 Outreach Health Desk",
    ward: "Bafal Dhalpa, Kathmandu Ward 13",
    type: "Health Post",
    openHours: "10:00 AM - 3:00 PM (Mon-Fri)",
    feeRs: 0,
    lastChecked: "2026-12-14"
  }
];

let allFacilities = [];
let favouriteIds = new Set();

const dom = {
  searchInput: document.querySelector("#searchInput"),
  categorySelect: document.querySelector("#categorySelect"),
  sortSelect: document.querySelector("#sortSelect"),
  cardsGrid: document.querySelector("#cardsGrid"),
  statusMessage: document.querySelector("#statusMessage"),
  summaryMetrics: document.querySelector("#summaryMetrics"),
  feeChart: document.querySelector("#feeChart"),
  facilityForm: document.querySelector("#facilityForm"),
  formFeedback: document.querySelector("#formFeedback"),
  resetSavedBtn: document.querySelector("#resetSavedBtn"),
  themeToggle: document.querySelector("#themeToggle"),
  shareFilterBtn: document.querySelector("#shareFilterBtn"),
  fields: {
    name: document.querySelector("#facName"),
    area: document.querySelector("#facArea"),
    type: document.querySelector("#facType"),
    hours: document.querySelector("#facHours"),
    fee: document.querySelector("#facFee")
  },
  errors: {
    name: document.querySelector("#err-name"),
    area: document.querySelector("#err-area"),
    type: document.querySelector("#err-type"),
    hours: document.querySelector("#err-hours"),
    fee: document.querySelector("#err-fee")
  }
};

const readStorageJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorageJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
};

const loadFavourites = () => {
  const saved = readStorageJson(STORAGE_KEYS.favourites, []);
  favouriteIds = new Set(Array.isArray(saved) ? saved : []);
};

const saveFavourites = () => {
  writeStorageJson(STORAGE_KEYS.favourites, [...favouriteIds]);
};

const applySavedTheme = () => {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  dom.themeToggle.setAttribute("aria-pressed", String(isDark));
  dom.themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
};

const applyUrlParams = () => {
  const params = new URLSearchParams(window.location.search);
  const typeParam = params.get("type");
  const queryParam = params.get("q");

  if (typeParam) {
    const validOption = [...dom.categorySelect.options].find(
      (opt) => opt.value.toLowerCase() === typeParam.toLowerCase()
    );
    if (validOption) {
      dom.categorySelect.value = validOption.value;
    }
  }

  if (queryParam) {
    dom.searchInput.value = queryParam;
  }
};

const loadFacilitiesData = async () => {
  const customRecords = readStorageJson(STORAGE_KEYS.customRecords, []);
  const safeCustom = Array.isArray(customRecords) ? customRecords : [];

  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const jsonData = await response.json();
    const baseRecords = Array.isArray(jsonData) && jsonData.length > 0 ? jsonData : FALLBACK_RECORDS;
    allFacilities = [...safeCustom, ...baseRecords];
  } catch {
    // Falls back to built-in records if opened directly via file:// without a local server
    allFacilities = [...safeCustom, ...FALLBACK_RECORDS];
  }
};

const getFilteredAndSorted = () => {
  const query = dom.searchInput.value.trim().toLowerCase();
  const selectedType = dom.categorySelect.value;
  const sortMode = dom.sortSelect.value;

  const filtered = allFacilities.filter((item) => {
    const matchesCategory = selectedType === "all" || item.type === selectedType;
    const matchesText =
      query === "" ||
      item.name.toLowerCase().includes(query) ||
      item.ward.toLowerCase().includes(query) ||
      item.openHours.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query);

    return matchesCategory && matchesText;
  });

  if (sortMode === "fee-asc") {
    return [...filtered].sort((a, b) => a.feeRs - b.feeRs);
  }
  if (sortMode === "fee-desc") {
    return [...filtered].sort((a, b) => b.feeRs - a.feeRs);
  }
  return filtered;
};

const renderSummaryAndChart = (visibleItems) => {
  const count = visibleItems.length;

  const totals = visibleItems.reduce(
    (acc, { feeRs }) => {
      acc.sumFee += Number(feeRs) || 0;
      if (Number(feeRs) === 0) {
        acc.freeCount += 1;
      }
      return acc;
    },
    { sumFee: 0, freeCount: 0 }
  );

  const avgFee = count > 0 ? Math.round(totals.sumFee / count) : 0;

  dom.summaryMetrics.innerHTML = `
    <div class="metric-card">
      <span class="metric-value">${count} of ${allFacilities.length}</span>
      <span class="metric-label">Matching Facilities Shown</span>
    </div>
    <div class="metric-card">
      <span class="metric-value">NPR ${avgFee}</span>
      <span class="metric-label">Average Fee in Current View</span>
    </div>
    <div class="metric-card">
      <span class="metric-value">${totals.freeCount}</span>
      <span class="metric-label">Free / Zero-Fee Options</span>
    </div>
  `;

  const categories = ["Health Post", "Pharmacy", "Clinic", "Hospital"];
  const averagesByType = categories.map((category) => {
    const matching = allFacilities.filter((entry) => entry.type === category);
    const totalForType = matching.reduce((sum, entry) => sum + (Number(entry.feeRs) || 0), 0);
    const avg = matching.length > 0 ? Math.round(totalForType / matching.length) : 0;
    return { category, avg };
  });

  const maxAvg = Math.max(...averagesByType.map((row) => row.avg), 1);

  dom.feeChart.innerHTML = averagesByType
    .map(({ category, avg }) => {
      const widthPercent = Math.round((avg / maxAvg) * 100);
      return `
        <div class="bar-row">
          <span>${category}</span>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${widthPercent}%;"></div>
          </div>
          <span>NPR ${avg}</span>
        </div>
      `;
    })
    .join("");
};

const createFacilityCard = (facility) => {
  const { id, name, ward, type, openHours, feeRs, lastChecked } = facility;
  const isFav = favouriteIds.has(id);

  const article = document.createElement("article");
  article.className = isFav ? "facility-card is-favourite" : "facility-card";
  article.dataset.id = id;

  const topRow = document.createElement("div");
  topRow.className = "card-top";

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = name;

  const badge = document.createElement("span");
  badge.className = "type-tag";
  badge.textContent = type;

  topRow.append(title, badge);

  const metaList = document.createElement("ul");
  metaList.className = "card-meta";

  const metaEntries = [
    ["Location", ward],
    ["Hours", openHours],
    ["Fee", feeRs === 0 ? "NPR 0 (Free / Standard Dispensing)" : `NPR ${feeRs}`],
    ["Checked", lastChecked]
  ];

  metaEntries.forEach(([labelText, valueText]) => {
    const li = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = `${labelText}: `;
    li.append(strong, document.createTextNode(valueText));
    metaList.appendChild(li);
  });

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = "fav-btn";
  favBtn.dataset.action = "toggle-fav";
  favBtn.setAttribute("aria-pressed", String(isFav));
  favBtn.textContent = isFav ? "Saved" : "Save";

  actions.appendChild(favBtn);
  article.append(topRow, metaList, actions);

  return article;
};

const renderDirectory = () => {
  const visibleItems = getFilteredAndSorted();
  renderSummaryAndChart(visibleItems);

  dom.cardsGrid.innerHTML = "";

  if (visibleItems.length === 0) {
    dom.statusMessage.textContent = "No facilities match your current search or filter. Try clearing a filter.";
    return;
  }

  dom.statusMessage.textContent = `Showing ${visibleItems.length} ${visibleItems.length === 1 ? "facility" : "facilities"} (${favouriteIds.size} saved).`;

  const fragment = document.createDocumentFragment();
  visibleItems.forEach((item) => {
    fragment.appendChild(createFacilityCard(item));
  });
  dom.cardsGrid.appendChild(fragment);
};

const clearValidationErrors = () => {
  Object.values(dom.errors).forEach((el) => {
    el.textContent = "";
  });
  dom.formFeedback.textContent = "";
};

const validateFacilityForm = (values) => {
  const errors = {};
  const numericFee = Number(values.feeText);

  if (values.name.trim().length < 2) {
    errors.name = "Please enter a facility name (at least 2 characters).";
  }
  if (values.area.trim().length < 2) {
    errors.area = "Please specify the area in Kalanki, Sitapaila, or Bafal.";
  }
  if (!values.type) {
    errors.type = "Please select a category.";
  }
  if (values.hours.trim().length < 3) {
    errors.hours = "Please enter opening hours.";
  }
  if (values.feeText.trim() === "" || Number.isNaN(numericFee) || numericFee < 0) {
    errors.fee = "Enter a valid fee of 0 or higher in NPR.";
  }

  return errors;
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  clearValidationErrors();

  const values = {
    name: dom.fields.name.value,
    area: dom.fields.area.value,
    type: dom.fields.type.value,
    hours: dom.fields.hours.value,
    feeText: dom.fields.fee.value
  };

  const errors = validateFacilityForm(values);
  const errorKeys = Object.keys(errors);

  if (errorKeys.length > 0) {
    errorKeys.forEach((key) => {
      dom.errors[key].textContent = errors[key];
    });
    const firstInvalid = dom.fields[errorKeys[0]];
    if (firstInvalid) {
      firstInvalid.focus();
    }
    return;
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const newRecord = {
    id: `custom-${Date.now()}`,
    name: values.name.trim(),
    ward: values.area.trim(),
    type: values.type,
    openHours: values.hours.trim(),
    feeRs: Number(values.feeText),
    lastChecked: todayIso
  };

  const existingCustom = readStorageJson(STORAGE_KEYS.customRecords, []);
  const updatedCustom = [newRecord, ...(Array.isArray(existingCustom) ? existingCustom : [])];
  writeStorageJson(STORAGE_KEYS.customRecords, updatedCustom);

  allFacilities = [newRecord, ...allFacilities];
  dom.facilityForm.reset();
  dom.formFeedback.textContent = `Added "${newRecord.name}" and saved it in your browser.`;
  renderDirectory();
};

const handleCardContainerClick = (event) => {
  const button = event.target.closest('button[data-action="toggle-fav"]');
  if (!button) {
    return;
  }

  const card = button.closest("[data-id]");
  if (!card) {
    return;
  }

  const { id } = card.dataset;
  if (favouriteIds.has(id)) {
    favouriteIds.delete(id);
  } else {
    favouriteIds.add(id);
  }

  saveFavourites();
  renderDirectory();
};

const handleThemeToggle = () => {
  const nextIsDark = !document.body.classList.contains("dark-mode");
  localStorage.setItem(STORAGE_KEYS.theme, nextIsDark ? "dark" : "light");
  applySavedTheme();
};

const handleShareFilter = async () => {
  const url = new URL(window.location.href);
  const selectedType = dom.categorySelect.value;
  const query = dom.searchInput.value.trim();

  if (selectedType && selectedType !== "all") {
    url.searchParams.set("type", selectedType);
  } else {
    url.searchParams.delete("type");
  }

  if (query) {
    url.searchParams.set("q", query);
  } else {
    url.searchParams.delete("q");
  }

  window.history.replaceState({}, "", url);

  try {
    await navigator.clipboard.writeText(url.toString());
    dom.statusMessage.textContent = `Shareable link copied: ${url.toString()}`;
  } catch {
    dom.statusMessage.textContent = `Shareable URL updated in address bar: ${url.toString()}`;
  }
};

const handleResetCustomRecords = () => {
  localStorage.removeItem(STORAGE_KEYS.customRecords);
  clearValidationErrors();
  dom.formFeedback.textContent = "Cleared locally added facilities.";
  loadFacilitiesData().then(renderDirectory);
};

const attachEventListeners = () => {
  dom.searchInput.addEventListener("input", renderDirectory);
  dom.categorySelect.addEventListener("change", renderDirectory);
  dom.sortSelect.addEventListener("change", renderDirectory);
  dom.cardsGrid.addEventListener("click", handleCardContainerClick);
  dom.facilityForm.addEventListener("submit", handleFormSubmit);
  dom.resetSavedBtn.addEventListener("click", handleResetCustomRecords);
  dom.themeToggle.addEventListener("click", handleThemeToggle);
  dom.shareFilterBtn.addEventListener("click", handleShareFilter);
};

const initApp = async () => {
  applySavedTheme();
  loadFavourites();
  applyUrlParams();
  attachEventListeners();
  await loadFacilitiesData();
  renderDirectory();
};

initApp();
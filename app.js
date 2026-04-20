const STORAGE_KEY = "voltshare-state-v1";

const seedState = {
  currentUserId: "user-hybrid-1",
  users: [
    {
      id: "user-hybrid-1",
      name: "Maya Haddad",
      email: "maya@voltshare.com",
      password: "voltshare123",
      role: "Hybrid",
      location: "Beirut",
      credits: 420,
      energyBought: 74,
      energySold: 126,
      badge: "Community Solar Leader",
    },
    {
      id: "user-buyer-1",
      name: "Metro Clinic",
      email: "ops@metroclinic.com",
      password: "voltshare123",
      role: "Buyer",
      location: "Baabda",
      credits: 260,
      energyBought: 182,
      energySold: 0,
      badge: "Reliable Consumer",
    },
    {
      id: "user-seller-1",
      name: "Green Corner Cafe",
      email: "solar@greencorner.com",
      password: "voltshare123",
      role: "Seller",
      location: "Jounieh",
      credits: 360,
      energyBought: 0,
      energySold: 194,
      badge: "Top Producer",
    },
  ],
  listings: [
    { id: "lst-1", sellerId: "user-seller-1", sellerName: "Green Corner Cafe", sellerType: "Business", location: "Jounieh", kwh: 32.5, price: 4.68, availability: "Today 10:00 - 18:00" },
    { id: "lst-2", sellerId: "user-hybrid-1", sellerName: "Maya Haddad Residence", sellerType: "Household", location: "Beirut", kwh: 18, price: 4.55, availability: "Today 12:00 - 17:00" },
    { id: "lst-3", sellerId: "hospital-1", sellerName: "Starlight Hospital", sellerType: "Hospital", location: "Baabda", kwh: 54, price: 4.82, availability: "Today 09:00 - 20:00" },
    { id: "lst-4", sellerId: "coop-1", sellerName: "Metn Solar Cooperative", sellerType: "Community", location: "Metn", kwh: 41, price: 4.61, availability: "Tomorrow 08:00 - 16:00" },
    { id: "lst-5", sellerId: "seller-2", sellerName: "Aley Smart Homes", sellerType: "Household", location: "Aley", kwh: 23, price: 4.73, availability: "Today 14:00 - 19:00" },
  ],
  transactions: [
    { id: "tx-1001", date: "2026-04-19 09:15", type: "Purchase", counterparty: "Green Corner Cafe", energy: 12.5, credits: 58.5, status: "Completed" },
    { id: "tx-1002", date: "2026-04-18 18:20", type: "Sale", counterparty: "Metro Clinic", energy: 16, credits: 76.8, status: "Completed" },
    { id: "tx-1003", date: "2026-04-18 12:40", type: "Donation", counterparty: "Community Energy Pool", energy: 0, credits: 25, status: "Completed" },
    { id: "tx-1004", date: "2026-04-17 15:05", type: "Purchase", counterparty: "Starlight Hospital", energy: 8.4, credits: 40.4, status: "Pending" },
  ],
  notifications: [
    "Demand increased in Beirut commercial districts.",
    "Community donation pool matched 18 credits to a clinic request.",
    "Three new household producers joined this week.",
  ],
  analytics: {
    usage: [18, 24, 21, 28, 33, 30, 26],
    credits: [260, 285, 300, 338, 364, 392, 420],
  },
};

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedState));
    return JSON.parse(JSON.stringify(seedState));
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedState));
    return JSON.parse(JSON.stringify(seedState));
  }
}

function setState(nextState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}

function getCurrentUser(state = getState()) {
  return state.users.find((user) => user.id === state.currentUserId) || state.users[0];
}

function formatCredits(value) {
  return `${Number(value).toFixed(1).replace(".0", "")} credits`;
}

function formatEnergy(value) {
  return `${Number(value).toFixed(1).replace(".0", "")} kWh`;
}

function formatPrice(value) {
  return `${Number(value).toFixed(2)} cr/kWh`;
}

function activateNavigation() {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === currentPage);
  });
}

function setupMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const actions = document.querySelector(".nav-actions");
  if (!toggle || !menu || !actions) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("is-open");
    actions.classList.toggle("is-open");
  });
}

function setupAuthTabs() {
  const tabs = document.querySelectorAll("[data-auth-tab]");
  const panels = document.querySelectorAll("[data-auth-panel]");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
      panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.authPanel === tab.dataset.authTab));
    });
  });
}

function setupAuthForms() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const state = getState();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      const user = state.users.find((item) => item.email.toLowerCase() === email && item.password === password);

      if (!user) {
        alert("Mock login failed. Use the seeded demo credentials or create a new account.");
        return;
      }

      state.currentUserId = user.id;
      setState(state);
      window.location.href = "dashboard.html";
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const state = getState();
      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim().toLowerCase();
      const password = document.getElementById("signupPassword").value;
      const role = document.getElementById("signupRole").value;

      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        password,
        role,
        location: "Beirut",
        credits: 180,
        energyBought: 0,
        energySold: 0,
        badge: "New Member",
      };

      state.users.push(newUser);
      state.currentUserId = newUser.id;
      state.notifications.unshift(`${name} joined VoltShare as a ${role.toLowerCase()} user.`);
      setState(state);
      window.location.href = "dashboard.html";
    });
  }
}

function renderMarketplace() {
  const rows = document.getElementById("marketplaceRows");
  if (!rows) return;

  const state = getState();
  const user = getCurrentUser(state);
  const locationFilter = document.getElementById("marketFilterLocation");
  const typeFilter = document.getElementById("marketFilterType");
  const sortFilter = document.getElementById("marketSort");
  const summary = document.getElementById("marketplaceSummary");

  const uniqueLocations = [...new Set(state.listings.map((listing) => listing.location))];
  if (locationFilter && locationFilter.options.length === 1) {
    uniqueLocations.forEach((location) => {
      const option = document.createElement("option");
      option.value = location;
      option.textContent = location;
      locationFilter.appendChild(option);
    });
  }

  function update() {
    const selectedLocation = locationFilter ? locationFilter.value : "all";
    const selectedType = typeFilter ? typeFilter.value : "all";
    const selectedSort = sortFilter ? sortFilter.value : "price-asc";

    const filteredListings = state.listings
      .filter((listing) => selectedLocation === "all" || listing.location === selectedLocation)
      .filter((listing) => selectedType === "all" || listing.sellerType === selectedType)
      .sort((a, b) => {
        if (selectedSort === "price-desc") return b.price - a.price;
        if (selectedSort === "energy-desc") return b.kwh - a.kwh;
        return a.price - b.price;
      });

    rows.innerHTML = filteredListings.map((listing) => `
      <tr>
        <td>${listing.sellerName}</td>
        <td>${listing.sellerType}</td>
        <td>${listing.location}</td>
        <td>${formatEnergy(listing.kwh)}</td>
        <td>${formatPrice(listing.price)}</td>
        <td><button class="table-action" type="button" data-buy-id="${listing.id}">Buy energy</button></td>
      </tr>
    `).join("");

    const totalEnergy = filteredListings.reduce((sum, listing) => sum + listing.kwh, 0);
    const avgPrice = filteredListings.length
      ? filteredListings.reduce((sum, listing) => sum + listing.price, 0) / filteredListings.length
      : 0;

    document.getElementById("listingCount").textContent = String(filteredListings.length);
    document.getElementById("averagePrice").textContent = formatPrice(avgPrice);
    document.getElementById("availableEnergy").textContent = formatEnergy(totalEnergy);
    document.getElementById("marketplaceCreditBalance").textContent = formatCredits(user.credits);
    summary.textContent = `${filteredListings.length} offers available for ${user.name}.`;

    rows.querySelectorAll("[data-buy-id]").forEach((button) => {
      button.addEventListener("click", () => handleBuy(button.dataset.buyId));
    });
  }

  function handleBuy(listingId) {
    const nextState = getState();
    const currentUser = getCurrentUser(nextState);
    const listing = nextState.listings.find((item) => item.id === listingId);
    if (!listing) return;

    const purchaseAmount = Math.min(5, listing.kwh);
    const totalCost = Number((purchaseAmount * listing.price).toFixed(2));

    if (currentUser.credits < totalCost) {
      alert("Not enough credits in the buyer wallet for this mock purchase.");
      return;
    }

    listing.kwh = Number((listing.kwh - purchaseAmount).toFixed(1));
    currentUser.credits = Number((currentUser.credits - totalCost).toFixed(2));
    currentUser.energyBought = Number((currentUser.energyBought + purchaseAmount).toFixed(1));
    const seller = nextState.users.find((item) => item.id === listing.sellerId || item.name === listing.sellerName);
    if (seller) {
      seller.credits = Number((seller.credits + totalCost).toFixed(2));
      seller.energySold = Number((seller.energySold + purchaseAmount).toFixed(1));
    }

    nextState.transactions.unshift({
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      type: "Purchase",
      counterparty: listing.sellerName,
      energy: purchaseAmount,
      credits: totalCost,
      status: "Completed",
    });

    nextState.notifications.unshift(`${currentUser.name} bought ${purchaseAmount} kWh from ${listing.sellerName}.`);
    nextState.listings = nextState.listings.filter((item) => item.kwh > 0);
    setState(nextState);
    renderMarketplace();
    renderNotifications();
  }

  [locationFilter, typeFilter, sortFilter].forEach((input) => {
    if (input) input.addEventListener("change", update);
  });

  const resetButton = document.getElementById("resetMarketplaceFilters");
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      locationFilter.value = "all";
      typeFilter.value = "all";
      sortFilter.value = "price-asc";
      update();
    });
  }

  update();
  populateDonationRecipients();
}

function populateDonationRecipients() {
  const select = document.getElementById("donationRecipient");
  if (!select) return;

  const state = getState();
  const currentUser = getCurrentUser(state);
  const recipients = state.users.filter((user) => user.id !== currentUser.id);
  select.innerHTML = recipients.map((user) => `<option value="${user.id}">${user.name} (${user.role})</option>`).join("");
}

function setupDonations() {
  const form = document.getElementById("donationForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const state = getState();
    const currentUser = getCurrentUser(state);
    const recipientId = document.getElementById("donationRecipient").value;
    const amount = Number(document.getElementById("donationAmount").value);
    const recipient = state.users.find((user) => user.id === recipientId);
    if (!recipient || amount <= 0 || currentUser.credits < amount) {
      alert("Donation could not be completed. Check the recipient and available balance.");
      return;
    }

    currentUser.credits -= amount;
    recipient.credits += amount;
    currentUser.badge = "Community Energy Champion";
    state.transactions.unshift({
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      type: "Donation",
      counterparty: recipient.name,
      energy: 0,
      credits: amount,
      status: "Completed",
    });
    state.notifications.unshift(`${currentUser.name} donated ${amount} credits to ${recipient.name}.`);
    setState(state);
    form.reset();
    document.getElementById("donationAmount").value = 10;
    renderMarketplace();
    renderNotifications();
  });
}

function renderNotifications() {
  const containers = [document.getElementById("notificationList"), document.getElementById("dashboardTransactions")];
  const state = getState();

  const notificationList = containers[0];
  if (notificationList) {
    notificationList.innerHTML = state.notifications.slice(0, 5).map((notification) => `
      <div class="notification-item">
        <strong>Platform update</strong>
        <p>${notification}</p>
      </div>
    `).join("");
  }

  const dashboardTransactions = containers[1];
  if (dashboardTransactions) {
    dashboardTransactions.innerHTML = state.transactions.slice(0, 4).map((tx) => `
      <div class="notification-item">
        <strong>${tx.type} - ${tx.counterparty}</strong>
        <p>${formatEnergy(tx.energy)} - ${formatCredits(tx.credits)} - ${tx.date}</p>
      </div>
    `).join("");
  }
}

function setupListingForm() {
  const form = document.getElementById("listingForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const state = getState();
    const currentUser = getCurrentUser(state);
    const newListing = {
      id: `lst-${Date.now()}`,
      sellerId: currentUser.id,
      sellerName: document.getElementById("listingSellerName").value.trim(),
      sellerType: document.getElementById("listingSellerType").value,
      location: document.getElementById("listingLocation").value,
      kwh: Number(document.getElementById("listingEnergy").value),
      price: Number(document.getElementById("listingPrice").value),
      availability: document.getElementById("listingAvailability").value.trim(),
    };

    state.listings.unshift(newListing);
    state.notifications.unshift(`${newListing.sellerName} listed ${newListing.kwh} kWh in ${newListing.location}.`);
    setState(state);
    form.reset();
    document.getElementById("listingSellerName").value = currentUser.name;
    renderSellerPreview();
  });

  const state = getState();
  const currentUser = getCurrentUser(state);
  document.getElementById("listingSellerName").value = currentUser.name;
}

function renderSellerPreview() {
  const container = document.getElementById("sellerListingPreview");
  if (!container) return;

  const state = getState();
  const currentUser = getCurrentUser(state);
  const userListings = state.listings.filter((listing) => listing.sellerId === currentUser.id || listing.sellerName === currentUser.name);
  const soldTransactions = state.transactions.filter((tx) => tx.type === "Sale" || (tx.type === "Purchase" && tx.counterparty === currentUser.name));

  document.getElementById("sellerCreditBalance").textContent = formatCredits(currentUser.credits);
  document.getElementById("sellerOfferCount").textContent = String(userListings.length);
  document.getElementById("sellerEnergySold").textContent = formatEnergy(currentUser.energySold);

  container.innerHTML = userListings.map((listing) => `
    <article class="listing-card">
      <strong>${listing.sellerName}</strong>
      <p>${listing.location} - ${listing.availability}</p>
      <p>${formatEnergy(listing.kwh)} at ${formatPrice(listing.price)}</p>
    </article>
  `).join("");

  if (!userListings.length) {
    container.innerHTML = `
      <article class="listing-card">
        <strong>No active offers yet</strong>
        <p>Your newly submitted listings will appear here immediately.</p>
        <p>Historical sales tracked: ${soldTransactions.length}</p>
      </article>
    `;
  }
}

function renderDashboard() {
  const dashboardCredits = document.getElementById("dashboardCredits");
  if (!dashboardCredits) return;

  const state = getState();
  const currentUser = getCurrentUser(state);

  dashboardCredits.textContent = formatCredits(currentUser.credits);
  document.getElementById("dashboardBought").textContent = formatEnergy(currentUser.energyBought);
  document.getElementById("dashboardSold").textContent = formatEnergy(currentUser.energySold);
  document.getElementById("dashboardBadge").textContent = currentUser.badge;

  const highlightContainer = document.getElementById("dashboardHighlights");
  highlightContainer.innerHTML = `
    <div class="notification-item">
      <strong>Carbon-conscious profile</strong>
      <p>Your recent trading activity supports reduced generator dependency in ${currentUser.location}.</p>
    </div>
    <div class="notification-item">
      <strong>Wallet readiness</strong>
      <p>${formatCredits(currentUser.credits)} available for purchases, donations, or future settlements.</p>
    </div>
    <div class="notification-item">
      <strong>Marketplace position</strong>
      <p>${state.listings.length} active listings are currently open across the network.</p>
    </div>
  `;

  drawLineChart("usageChart", state.analytics.usage, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], "#4f9d48", "#f1c84a");
  drawBarChart("creditsChart", state.analytics.credits, ["W1", "W2", "W3", "W4", "W5", "W6", "W7"], "#f1c84a");
  renderNotifications();
}

function renderTransactions() {
  const table = document.getElementById("transactionsTable");
  if (!table) return;

  const state = getState();
  table.innerHTML = state.transactions.map((tx) => `
    <tr>
      <td>${tx.date}</td>
      <td>${tx.type}</td>
      <td>${tx.counterparty}</td>
      <td>${formatEnergy(tx.energy)}</td>
      <td>${formatCredits(tx.credits)}</td>
      <td><span class="status-pill ${tx.status.toLowerCase()}">${tx.status}</span></td>
    </tr>
  `).join("");
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks for reaching out. This mock form is ready to connect to a backend endpoint.");
    form.reset();
  });
}

function drawLineChart(id, data, labels, lineColor, fillColor) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 38;
  const maxValue = Math.max(...data) * 1.15;

  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < 5; i += 1) {
    const y = padding + ((height - padding * 2) / 4) * i;
    ctx.strokeStyle = "rgba(40, 93, 42, 0.08)";
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  ctx.beginPath();
  data.forEach((value, index) => {
    const x = padding + ((width - padding * 2) / (data.length - 1)) * index;
    const y = height - padding - (value / maxValue) * (height - padding * 2);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineTo(width - padding, height - padding);
  ctx.lineTo(padding, height - padding);
  ctx.closePath();
  ctx.fillStyle = `${fillColor}40`;
  ctx.fill();

  data.forEach((value, index) => {
    const x = padding + ((width - padding * 2) / (data.length - 1)) * index;
    const y = height - padding - (value / maxValue) * (height - padding * 2);
    ctx.beginPath();
    ctx.fillStyle = lineColor;
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  labels.forEach((label, index) => {
    const x = padding + ((width - padding * 2) / (labels.length - 1)) * index;
    ctx.fillStyle = "#60725d";
    ctx.font = "12px Manrope";
    ctx.fillText(label, x - 10, height - 12);
  });
}

function drawBarChart(id, data, labels, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 38;
  const maxValue = Math.max(...data) * 1.15;
  const slot = (width - padding * 2) / data.length;

  ctx.clearRect(0, 0, width, height);

  data.forEach((value, index) => {
    const x = padding + slot * index + 10;
    const barHeight = (value / maxValue) * (height - padding * 2);
    const y = height - padding - barHeight;
    const barWidth = slot - 20;

    ctx.fillStyle = color;
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#60725d";
    ctx.font = "12px Manrope";
    ctx.fillText(labels[index], x + 2, height - 12);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  activateNavigation();
  setupMenu();
  setupAuthTabs();
  setupAuthForms();
  renderMarketplace();
  setupDonations();
  setupListingForm();
  renderSellerPreview();
  renderDashboard();
  renderTransactions();
  renderNotifications();
  setupContactForm();
});

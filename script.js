const MENU_DATA = {
  biryani: [
    {
      name: "Hyderabadi Chicken Dum Biryani",
      desc: "Long-grain saffron basmati steamed over tender spiced chicken, served with raita & mirchi ka salan.",
      price: 240,
      veg: false,
      badge: "Bestseller",
    },
    {
      name: "Café Bahar Mutton Dum Biryani",
      desc: "Slow-braised succulent mutton layered with caramelized onions, fresh mint, and house garam masala.",
      price: 320,
      veg: false,
      badge: "Signature",
    },
    {
      name: "Special Boneless Chicken 65 Biryani",
      desc: "Fragrant biryani rice crowned with crisp spiced boneless chicken pieces and curry-leaf tadka.",
      price: 290,
      veg: false,
      badge: "Guest Favourite",
    },
    {
      name: "Zafrani Veg & Paneer Dum Biryani",
      desc: "Garden vegetables and golden paneer cubes infused with saffron, rose water, and whole spices.",
      price: 210,
      veg: true,
      badge: "Pure Veg",
    },
    {
      name: "Egg Roast Dum Biryani",
      desc: "Aromatic Hyderabadi dum rice paired with masala-seared farm eggs and crisp birista.",
      price: 200,
      veg: false,
    },
    {
      name: "Nizami Family Pack Biryani",
      desc: "Generous platter crafted for sharing across the family table with double salan and raita.",
      price: 390,
      veg: false,
      badge: "Family Share",
    },
  ],
  tea: [
    {
      name: "Traditional Hyderabadi Irani Chai",
      desc: "Rich, slow-simmered milk tea with brisk Assam decoction and gentle cardamom aroma.",
      price: 30,
      veg: true,
      badge: "Signature Tea",
    },
    {
      name: "Zafrani Badam Masala Chai",
      desc: "Traditional tea finished with crushed almonds and saffron strands, brewed fresh from 10 AM.",
      price: 45,
      veg: true,
    },
    {
      name: "Osmania Biscuits (Plate of 4)",
      desc: "Classic sweet-and-salted melt-in-the-mouth Hyderabad bakery biscuits baked for chai dipping.",
      price: 40,
      veg: true,
      badge: "Classic Pairing",
    },
    {
      name: "Warm Bun Maska & Irani Chai",
      desc: "Soft toasted sweet bun generously layered with whipped butter alongside a hot glass of chai.",
      price: 75,
      veg: true,
    },
    {
      name: "Café Bahar Morning Tiffins Platter",
      desc: "Crisp dosa, steamed idli, medu vada, coconut chutney, and piping hot sambar served fresh.",
      price: 120,
      veg: true,
      badge: "From 10 AM",
    },
    {
      name: "Chicken Keema Lukhmi & Tea",
      desc: "Flaky square Hyderabadi savoury pastries filled with spiced minced meat, paired with tea.",
      price: 140,
      veg: false,
    },
  ],
  starters: [
    {
      name: "Hyderabadi Chicken 65",
      desc: "Crisp fried chicken tossed in yogurt, ginger-garlic, red chilli, and crackling curry leaves.",
      price: 230,
      veg: false,
      badge: "Crowd Pleaser",
    },
    {
      name: "Tandoori Chicken (Half)",
      desc: "Char-grilled chicken marinated overnight in hung curd, Kashmiri chilli, and roasted cumin.",
      price: 260,
      veg: false,
    },
    {
      name: "Apollo Fish Fry",
      desc: "Boneless river fish bites tossed in Hyderabad's iconic tangy garlic-chilli masala.",
      price: 280,
      veg: false,
    },
    {
      name: "Paneer Tikka Shashlik",
      desc: "Soft cottage cheese skewers char-roasted with bell peppers and mint chutney.",
      price: 220,
      veg: true,
    },
    {
      name: "Crispy Chilli Baby Corn",
      desc: "Indo-Chinese favourite wok-tossed with spring onions, crushed pepper, and soy glaze.",
      price: 200,
      veg: true,
    },
    {
      name: "Mutton Seekh Kebab",
      desc: "Hand-minced spiced mutton skewers cooked over glowing charcoal with onion rings.",
      price: 310,
      veg: false,
    },
  ],
  curries: [
    {
      name: "Butter Chicken Masala",
      desc: "Char-grilled chicken simmered in velvety tomato-fenugreek gravy with a swirl of cream.",
      price: 260,
      veg: false,
      badge: "Multi-Cuisine",
    },
    {
      name: "Kadai Paneer & Butter Naan",
      desc: "Cottage cheese tossed with crushed coriander, capsicum, and rich spiced onion-tomato masala.",
      price: 230,
      veg: true,
    },
    {
      name: "Dum Ka Murgh",
      desc: "Nizami slow-cooked chicken curry enriched with roasted cashews, chironji, and browned onions.",
      price: 270,
      veg: false,
      badge: "Hyderabadi Classic",
    },
    {
      name: "Dal Tadka & Jeera Rice",
      desc: "Comforting yellow lentils tempered with cumin, garlic, and ghee, paired with fragrant rice.",
      price: 200,
      veg: true,
    },
    {
      name: "Schezwan Chicken Fried Rice",
      desc: "Smoky wok-fried rice with tender chicken, crisp vegetables, and house-made Schezwan sauce.",
      price: 220,
      veg: false,
    },
    {
      name: "Double Ka Meetha",
      desc: "Warm Hyderabadi saffron-cardamom bread pudding topped with rabri and toasted cashews.",
      price: 110,
      veg: true,
      badge: "Sweet Finish",
    },
  ],
  feast: [
    {
      name: "All-You-Can-Eat Family Feast",
      desc: "Unlimited multi-cuisine dining experience featuring soup, starters, dum biryani, curries, breads, and dessert.",
      price: 380,
      veg: false,
      badge: "All You Can Eat",
    },
    {
      name: "All-You-Can-Eat Vegetarian Spread",
      desc: "Unlimited veg starters, zafrani biryani, paneer & dal mains, rotis, and traditional dessert.",
      price: 310,
      veg: true,
      badge: "All You Can Eat",
    },
    {
      name: "Biryani & Irani Chai Solo Combo",
      desc: "Single-serve Hyderabadi Chicken Dum Biryani paired with hot Irani Chai & two Osmania biscuits.",
      price: 280,
      veg: false,
      badge: "Best Value",
    },
    {
      name: "Kids Family Meal (High-Chair Friendly)",
      desc: "Mild buttered paneer/chicken rice bowl, crisp fries, and sweet custard crafted for little guests.",
      price: 200,
      veg: true,
    },
  ],
};

const orderBag = new Map();

function formatInr(amount) {
  return `\u20B9${amount}`;
}

function renderMenu(category) {
  const grid = document.getElementById("menuGrid");
  const items = MENU_DATA[category] || [];
  grid.innerHTML = items
    .map(
      (item, idx) => `
      <article class="menu-item-card">
        <div>
          <div class="menu-item-meta">
            <span class="veg-dot ${item.veg ? "" : "nonveg-dot"}" title="${item.veg ? "Vegetarian" : "Non-Vegetarian"}"></span>
            ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ""}
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-item-right">
          <span class="menu-price">${formatInr(item.price)}</span>
          <button class="add-btn" type="button" data-category="${category}" data-index="${idx}">+ Add</button>
        </div>
      </article>
    `
    )
    .join("");
}

function updateBagUI() {
  let count = 0;
  let total = 0;
  for (const entry of orderBag.values()) {
    count += entry.qty;
    total += entry.qty * entry.price;
  }
  document.getElementById("cartCount").textContent = String(count);
  document.getElementById("orderTotalAmount").textContent = formatInr(total);

  const listEl = document.getElementById("orderItemsList");
  if (orderBag.size === 0) {
    listEl.innerHTML = `<p style="color:#5c544b;margin:0.5rem 0;">Your order bag is empty. Add biryani, tea, or starters from the menu above.</p>`;
    return;
  }

  listEl.innerHTML = Array.from(orderBag.values())
    .map(
      (entry) => `
      <div class="order-item-row">
        <div>
          <strong>${entry.name}</strong>
          <div style="font-size:0.82rem;color:#5c544b;">${formatInr(entry.price)} each</div>
        </div>
        <div class="order-qty-controls">
          <button class="qty-btn" type="button" data-bag-action="dec" data-bag-key="${entry.name}">-</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" type="button" data-bag-action="inc" data-bag-key="${entry.name}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function updateLiveHoursBadge() {
  const badge = document.getElementById("liveStatusBadge");
  if (!badge) return;

  // Compute current time in IST (UTC+5:30)
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utcMs + 5.5 * 3600000);
  const hour = istDate.getHours();

  if (hour >= 10 && hour < 23) {
    badge.textContent = "Open Now · Opens 10 AM";
    badge.classList.remove("is-closed");
  } else {
    badge.textContent = "Closed · Opens 10 AM";
    badge.classList.add("is-closed");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Sticky header visibility on scroll
  const stickyHeader = document.getElementById("stickyHeader");
  const heroSection = document.getElementById("home");

  const handleScroll = () => {
    const threshold = Math.max(240, heroSection.offsetHeight * 0.65);
    if (window.scrollY > threshold) {
      stickyHeader.classList.add("is-visible");
    } else {
      stickyHeader.classList.remove("is-visible");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Drawer open/close
  const drawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  const openDrawer = () => {
    drawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  };

  document.getElementById("heroMenuBtn").addEventListener("click", openDrawer);
  document.getElementById("stickyMenuToggle").addEventListener("click", openDrawer);
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Menu category tabs
  const tabs = document.querySelectorAll(".menu-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderMenu(tab.dataset.category);
    });
  });

  // Filter links from Specialty Cards
  document.querySelectorAll("[data-filter-target]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.filterTarget;
      const targetTab = document.querySelector(`.menu-tab[data-category="${cat}"]`);
      if (targetTab) targetTab.click();
    });
  });

  // Initial menu render
  renderMenu("biryani");

  // Add to Order Bag
  document.getElementById("menuGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    const item = MENU_DATA[btn.dataset.category]?.[Number(btn.dataset.index)];
    if (!item) return;

    const existing = orderBag.get(item.name);
    if (existing) {
      existing.qty += 1;
    } else {
      orderBag.set(item.name, { name: item.name, price: item.price, qty: 1 });
    }
    updateBagUI();
    btn.textContent = "Added";
    setTimeout(() => {
      btn.textContent = "+ Add";
    }, 850);
  });

  // Order Modal controls
  const orderBackdrop = document.getElementById("orderModalBackdrop");
  const openOrderModal = () => {
    closeDrawer();
    updateBagUI();
    document.getElementById("orderFeedback").hidden = true;
    orderBackdrop.classList.add("open");
    orderBackdrop.setAttribute("aria-hidden", "false");
  };
  const closeOrderModal = () => {
    orderBackdrop.classList.remove("open");
    orderBackdrop.setAttribute("aria-hidden", "true");
  };

  ["viewCartBtn", "stickyOrderBtn", "visitOrderBtn", "drawerOrderBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openOrderModal);
  });
  document.getElementById("orderModalClose").addEventListener("click", closeOrderModal);
  orderBackdrop.addEventListener("click", (e) => {
    if (e.target === orderBackdrop) closeOrderModal();
  });

  document.getElementById("orderItemsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const key = btn.dataset.bagKey;
    const item = orderBag.get(key);
    if (!item) return;

    if (btn.dataset.bagAction === "inc") {
      item.qty += 1;
    } else {
      item.qty -= 1;
      if (item.qty <= 0) orderBag.delete(key);
    }
    updateBagUI();
  });

  document.getElementById("clearOrderBtn").addEventListener("click", () => {
    orderBag.clear();
    updateBagUI();
  });

  document.getElementById("placeOrderBtn").addEventListener("click", () => {
    const feedback = document.getElementById("orderFeedback");
    feedback.hidden = false;
    if (orderBag.size === 0) {
      feedback.textContent = "Please add at least one dish from the menu first, or call 096669 71971 directly.";
      return;
    }
    feedback.textContent =
      "Your pre-order summary is ready! Please call 096669 71971 to confirm pickup or table prep at Alekhya Towers.";
  });

  // Reservation Modal controls
  const reserveBackdrop = document.getElementById("reserveModalBackdrop");
  const reserveForm = document.getElementById("reserveForm");
  const reserveConfirm = document.getElementById("reserveConfirmation");
  const reserveTypeInput = document.getElementById("reserveType");
  const typePills = document.querySelectorAll(".type-pill");
  const dateInput = document.getElementById("guestDate");

  // Default date to today
  const today = new Date();
  dateInput.value = today.toISOString().split("T")[0];

  const setReserveType = (type) => {
    reserveTypeInput.value = type;
    typePills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.type === type);
    });
  };

  typePills.forEach((pill) => {
    pill.addEventListener("click", () => setReserveType(pill.dataset.type));
  });

  const openReserveModal = (type = "table") => {
    closeDrawer();
    setReserveType(type);
    reserveForm.hidden = false;
    reserveConfirm.hidden = true;
    reserveBackdrop.classList.add("open");
    reserveBackdrop.setAttribute("aria-hidden", "false");
  };

  const closeReserveModal = () => {
    reserveBackdrop.classList.remove("open");
    reserveBackdrop.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-open-reserve]").forEach((btn) => {
    btn.addEventListener("click", () => openReserveModal(btn.dataset.openReserve));
  });
  document.getElementById("reserveModalClose").addEventListener("click", closeReserveModal);
  document.getElementById("confirmDoneBtn").addEventListener("click", closeReserveModal);
  reserveBackdrop.addEventListener("click", (e) => {
    if (e.target === reserveBackdrop) closeReserveModal();
  });

  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const date = document.getElementById("guestDate").value;
    const time = document.getElementById("guestTime").value;
    const count = document.getElementById("guestCount").value;
    const highChair = document.getElementById("highChairCheck").checked ? " with baby high chair" : "";
    const typeLabels = {
      table: "Family Dining Table",
      private: "Private Dining Room",
      room: "Luxury Room Enquiry",
    };

    document.getElementById("confirmSummary").textContent =
      `Thank you, ${name}. Your ${typeLabels[reserveTypeInput.value]} request for ${count}${highChair} on ${date} at ${time} has been prepared.`;
    reserveForm.hidden = true;
    reserveConfirm.hidden = false;
  });

  // ESC closes modals/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeReserveModal();
      closeOrderModal();
    }
  });

  updateLiveHoursBadge();
  updateBagUI();
});

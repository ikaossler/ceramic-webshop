import "./style.scss";

let cartOpenedManually = false;

const cart = [];
const cartSection = document.querySelector("#cart");
const productContainer = document.querySelector("#product-list");

const products = [
  {
    id: 1,
    name: "Drip Coffee Filter Holder",
    price: 150,
    rating: 3,
    category: "drinkware",
    img: "Assets/coffedripper.jpg",
  },
  {
    id: 2,
    name: "Cup without Handle",
    price: 150,
    rating: 5,
    category: "drinkware",
    img: "Assets/cup.jpg",
  },
  {
    id: 3,
    name: "Cup with Handle",
    price: 180,
    rating: 3,
    category: "drinkware",
    img: "Assets/cupwhandle.jpg",
  },
  {
    id: 4,
    name: "Decorative Bowl",
    price: 300,
    rating: 2,
    category: "decor",
    img: "Assets/decorativebowl.jpg",
  },
  {
    id: 5,
    name: "Milk Jug",
    price: 375,
    rating: 2,
    category: "drinkware",
    img: "Assets/milkjug.jpg",
  },
  {
    id: 6,
    name: "Pasta Plate",
    price: 150,
    rating: 5,
    category: "dinnerware",
    img: "Assets/pastaplate.jpg",
  },
  {
    id: 7,
    name: "Bowl",
    price: 350,
    rating: 5,
    category: "dinnerware",
    img: "Assets/pexels-cup-of-couple-6963811.jpg",
  },
  {
    id: 8,
    name: "Plate",
    price: 200,
    rating: 5,
    category: "dinnerware",
    img: "Assets/plates.jpg",
  },
  {
    id: 9,
    name: "Plate and Bowl Set",
    price: 500,
    rating: 4,
    category: "dinnerware",
    img: "Assets/set.jpg",
  },
  {
    id: 10,
    name: "Vase",
    price: 160,
    rating: 3,
    category: "decor",
    img: "Assets/vase.jpg",
  },
];

function renderProducts(list) {
  productContainer.innerHTML = "";
  list.forEach((product) => {
    const html = `
      <article>
        <h2>${product.name}</h2>
        <img src="${product.img}" alt="${product.name}"> 
        <p>Price: ${product.price} kr</p>
        <p>Rating: ${product.rating} / 5</p>
        <p>Category: ${product.category}</p>
        <button class="subtract" data-id="${product.id}">-</button>
        <input type="number" value="0" min="0" class="currentCount" id="amount-${product.id}">
        <button class="add" data-id="${product.id}">+</button>
        <button class="buy-btn" data-id="${product.id}">Buy</button>
      </article>
    `;
    productContainer.innerHTML += html;
  });

  setupButtons();

  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach((btn) => {
    btn.addEventListener("click", addProductsToCart);
  });
}

function setupButtons() {
  const minus = document.querySelectorAll(".subtract");
  const plus = document.querySelectorAll(".add");

  minus.forEach((button) => {
    button.addEventListener("click", subtract);
  });

  plus.forEach((button) => {
    button.addEventListener("click", add);
  });
}

function subtract(event) {
  const btn = event.target;
  const article = btn.parentElement;
  const input = article.querySelector(".currentCount");
  let currentValue = Number(input.value);
  if (currentValue > 0) input.value = currentValue - 1;
}

function add(event) {
  const btn = event.target;
  const article = btn.parentElement;
  const input = article.querySelector(".currentCount");
  let currentValue = Number(input.value);
  input.value = currentValue + 1;
}

function addProductsToCart(event) {
  const clickedId = Number(event.currentTarget.dataset.id);
  const product = products.find((p) => p.id === clickedId);
  if (!product) return;

  const inputField = document.querySelector(`#amount-${clickedId}`);
  let amount = Number(inputField.value);
  if (amount < 1) return;

  inputField.value = 0;

  const existing = cart.find((p) => p.id === clickedId);
  if (!existing) {
    cart.push({ ...product, amount });
  } else {
    existing.amount += amount;
  }

  printCart();

  if (!cartOpenedManually) {
    showCartTemporarily();
  }
  startOrderTimer();
}

function highlightCartTotal() {
  const cartTotal = document.getElementById("cart-total");
  if (!cartTotal) return;

  cartTotal.classList.add("highlight");

  setTimeout(() => {
    cartTotal.classList.remove("highlight");
  }, 600);
}

function printCart() {
  const cartList = document.querySelector("#cart-list");
  const cartTotal = document.querySelector("#cart-total");

  cartList.innerHTML = "";

  let totalSum = 0;

  cart.forEach((item, index) => {
    cartList.innerHTML += `
      <p>
        ${item.name}:
        <button data-id="${item.id}" class="decrease-cart-product">-</button>
        ${item.amount} st
        <button data-id="${item.id}" class="increase-cart-product">+</button>
        <button data-id="${index}" class="delete-product">Radera</button>
      </p>
    `;
  });

  const baseTotal = calculateBaseTotal(cart);
  const mondayTotal = applyMondayDiscount(baseTotal);
  const finalTotal = applyMaxDiscount(baseTotal, mondayTotal);

  let totalItems = 0;
  cart.forEach((item) => {
    totalItems += item.amount;
  });

  const shippingCost = calculateShipping(totalItems, finalTotal);

  cartList.innerHTML += `<p>Sum: ${Math.round(finalTotal)} kr</p>`;

  cartList.innerHTML += `<p>Shipping: ${Math.round(shippingCost)} kr</p>`;

  const totalWithShipping = finalTotal + shippingCost;
  cartTotal.textContent = `Total: ${Math.round(totalWithShipping)} kr`;

  if (mondayTotal < baseTotal) {
    cartList.innerHTML += `<p class="discount-info">Monday discount: 10% off on the whole order</p>`;
  }

  const invoiceRadio = document.querySelector(
    'input[name="payment"][value="invoice"]',
  );
  const cardRadio = document.querySelector(
    'input[name="payment"][value="card"]',
  );

  if (invoiceRadio && cardRadio) {
    if (finalTotal > 800) {
      invoiceRadio.disabled = true;
      if (invoiceRadio.checked) {
        cardRadio.checked = true;
        if (typeof togglePaymentFields === "function") {
          togglePaymentFields();
        }
      }
    } else {
      invoiceRadio.disabled = false;
    }
  }

  highlightCartTotal();

  function calculateBaseTotal(cart) {
    let total = 0;

    cart.forEach((item) => {
      let price = item.price;

      if (isWeekendSurchargeActive()) {
        price *= 1.15;
      }

      let itemTotal = price * item.amount;
      if (item.amount >= 10) {
        itemTotal *= 0.9;
      }

      total += itemTotal;
    });

    return Math.round(total);
  }

  function applyMondayDiscount(total) {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    if (day === 1 && hour < 10) {
      return total * 0.9;
    }

    return total;
  }

  function applyMaxDiscount(baseTotal, discountedTotal) {
    const minTotal = baseTotal * 0.5;

    if (discountedTotal < minTotal) {
      return minTotal;
    }

    return discountedTotal;
  }

  function isWeekendSurchargeActive() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    if (day === 5 && hour >= 15) return true;
    if (day === 6) return true;
    if (day === 0) return true;
    if (day === 1 && hour < 3) return true;

    return false;
  }

  function calculateShipping(totalItems, totalPrice) {
    // Ingen frakt syns om inga varor i kundvagnen
    if (totalItems === 0) return 0;

    // Fri frakt vid order över 15 produkter
    if (totalItems > 14) return 0;

    // Annars 25 kr + 10% av totalbeloppet
    return 25 + totalPrice * 0.1;
  }

  cartList.innerHTML += `<button id="checkout-btn">Checkout</button>`;

  addCartButtonsListeners();

  const checkoutBtn = document.querySelector("#checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      document.querySelector("#checkout").classList.remove("hidden");

      cartSection.classList.add("hidden");
      toggleCartBtn.textContent = "Show Cart";
      cartOpenedManually = false;
      const discountInput = document.getElementById("discount-code");
      if (discountInput) {
        discountInput.addEventListener("input", () => {
          updateOrderSummary();
          validateDiscountCode();
          validateForm();
        });
      }

      updateOrderSummary();
    });
  }
}

function addCartButtonsListeners() {
  const deleteButtons = document.querySelectorAll("button.delete-product");
  deleteButtons.forEach((btn) =>
    btn.addEventListener("click", deleteProductFromCart),
  );

  const decreaseButtons = document.querySelectorAll(
    "button.decrease-cart-product",
  );
  decreaseButtons.forEach((btn) =>
    btn.addEventListener("click", decreaseProductFromCart),
  );

  const increaseButtons = document.querySelectorAll(
    "button.increase-cart-product",
  );
  increaseButtons.forEach((btn) =>
    btn.addEventListener("click", increaseProductFromCart),
  );
}

function decreaseProductFromCart(e) {
  const productId = Number(e.currentTarget.dataset.id);
  const product = cart.find((p) => p.id === productId);
  if (!product) return;

  if (product.amount > 1) {
    product.amount--;
  } else {
    const index = cart.findIndex((p) => p.id === productId);
    if (index > -1) cart.splice(index, 1);
  }
  printCart();
}

function increaseProductFromCart(e) {
  const productId = Number(e.currentTarget.dataset.id);
  const product = cart.find((p) => p.id === productId);
  if (!product) return;

  product.amount++;
  printCart();
}

function deleteProductFromCart(e) {
  const index = Number(e.currentTarget.dataset.id);
  cart.splice(index, 1);
  printCart();
}

function showCart() {
  cartSection.classList.add("visible");
  cartSection.classList.remove("hidden");
}

function hideCart() {
  cartSection.classList.remove("visible");
  setTimeout(() => {
    cartSection.classList.add("hidden");
  }, 300);
}

function showCartTemporarily() {
  if (cartOpenedManually) return;
  showCart();
  setTimeout(() => {
    if (!cartOpenedManually) {
      hideCart();
    }
  }, 2000);
}

const toggleCartBtn = document.querySelector("#toggle-cart-btn");
toggleCartBtn.addEventListener("click", () => {
  if (cartSection.classList.contains("visible")) {
    hideCart();
    toggleCartBtn.textContent = "Show Cart";
    cartOpenedManually = false;
  } else {
    showCart();
    toggleCartBtn.textContent = "Hide Cart";
    cartOpenedManually = true;
  }
});

const checkoutBtn = document.querySelector("#checkout-btn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    document.querySelector("#checkout").classList.remove("hidden");
    cartSection.classList.add("hidden");
    toggleCartBtn.textContent = "Show Cart";
    cartOpenedManually = false;

    updateOrderSummary();
  });
}

renderProducts(products);
printCart();

const form = document.getElementById("order-form");
const orderBtn = document.getElementById("orderBtn");
const paymentRadios = document.querySelectorAll('input[name="payment"]');

form.addEventListener("input", (e) => {
  validateSingleField(e.target);
});

function validateSingleField(input) {
  const fieldName = input.name;
  if (!fields[fieldName]) return;

  const value = input.value.trim();
  const errorSpan = input.parentElement.querySelector(".error");

  if (!input.hasAttribute("data-touched")) {
    input.setAttribute("data-touched", "true");
  }

  if (
    input.getAttribute("data-touched") === "true" &&
    value !== "" &&
    !validateField(fieldName)
  ) {
    if (errorSpan) errorSpan.classList.remove("hidden");
    input.setAttribute("aria-invalid", "true");
  } else {
    if (errorSpan) errorSpan.classList.add("hidden");
    input.removeAttribute("aria-invalid");
  }
}

const filterSelect = document.getElementById("product-filter");
const sortSelect = document.getElementById("product-sort");

function filterAndSortProducts() {
  let filtered = [...products];

  const category = filterSelect.value;
  if (category && category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }

  const sort = sortSelect.value;
  if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// Lägg på event listeners
filterSelect.addEventListener("change", filterAndSortProducts);
sortSelect.addEventListener("change", filterAndSortProducts);

// Om du vill, koppla till reset-knappen också:
const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
  filterSelect.value = "all";
  sortSelect.value = "name";
  renderProducts(products);
});

function validateFormSilent() {
  let isValid = true;
  const payment = paymentMethod();

  Object.keys(fields).forEach((field) => {
    if (field === "personalnumber" && payment !== "invoice") return;
    if (
      (field === "cardnumber" || field === "cvv" || field === "expiry") &&
      payment !== "card"
    )
      return;

    if (!fields[field]) return;

    if (!validateField(field)) {
      isValid = false;
    }
  });

  if (!validateDiscountCode()) {
    isValid = false;
  }

  orderBtn.disabled = !isValid;

  if (isValid) {
    highlightCartTotal();
  }
}

const regex = {
  firstname: /^[a-zåäö]{2,}$/i,
  lastname: /^[a-zåäö]{2,}$/i,
  address: /^[\wåäöÅÄÖ0-9\s.\-]{3,}$/i,
  postalcode: /^\d{3}\s?\d{2}$/,
  city: /^[a-zåäö\s\-]{2,}$/i,
  portcode: /^\d{1,4}$/,
  phone: /^\+?\d{7,15}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  personalnumber: /^(19|20)?\d{6}[-]?\d{4}$/,
  cardnumber: /^\d{13,19}$/,
  cvv: /^\d{3,4}$/,
  expiry: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
};

const fields = {
  firstname: document.getElementById("firstname"),
  lastname: document.getElementById("lastname"),
  address: document.getElementById("address"),
  postalcode: document.getElementById("postalcode"),
  city: document.getElementById("city"),
  portcode: document.getElementById("portcode"),
  phone: document.getElementById("phone"),
  email: document.getElementById("email"),
  personalnumber: document.getElementById("personalnumber"),
  privacy: document.getElementById("privacy"),
  cardnumber: document.getElementById("cardnumber"),
  cvv: document.getElementById("cardcvc"),
  expiry: document.getElementById("cardexpiry"),
};

Object.values(fields).forEach((field) => {
  if (!field) return;
  field.addEventListener("input", (e) => {
    validateSingleField(e.target);
    validateForm();
  });
});

Object.values(fields).forEach((field) => {
  if (!field) return;
  field.setAttribute("data-touched", "true");
  validateSingleField(field);
});

togglePaymentFields();
validateForm();

const invoiceDetails = document.getElementById("invoice-details");
const cardDetails = document.getElementById("card-details");

function validateField(fieldName) {
  if (fieldName === "personalnumber") {
    if (paymentMethod() === "invoice") {
      return regex.personalnumber.test(fields.personalnumber.value.trim());
    }
    return true;
  }
  if (fieldName === "portcode") {
    return fields.portcode
      ? regex.portcode.test(fields.portcode.value.trim()) ||
          fields.portcode.value.trim() === ""
      : true;
  }
  if (fieldName === "privacy") {
    return fields.privacy.checked;
  }
  return regex[fieldName].test(fields[fieldName].value.trim());
}

function paymentMethod() {
  return document.querySelector('input[name="payment"]:checked').value;
}

function togglePaymentFields() {
  if (paymentMethod() === "invoice") {
    invoiceDetails.classList.remove("hidden");
    cardDetails.classList.add("hidden");
  } else {
    invoiceDetails.classList.add("hidden");
    cardDetails.classList.remove("hidden");
  }
}

function validateDiscountCode() {
  const discountInput = document.getElementById("discount-code");
  const discountError = discountInput.parentElement.querySelector(".error");
  const code = discountInput.value.trim();

  const valid = code === "" || code === "SAVE10";

  if (!valid) {
    discountError.classList.remove("hidden");
    discountInput.setAttribute("aria-invalid", "true");
  } else {
    discountError.classList.add("hidden");
    discountInput.removeAttribute("aria-invalid");
  }

  return valid;
}

function validateForm() {
  let isValid = true;
  const payment = paymentMethod();

  Object.keys(fields).forEach((field) => {
    if (field === "personalnumber" && payment !== "invoice") return;
    if (
      (field === "cardnumber" || field === "cvv" || field === "expiry") &&
      payment !== "card"
    )
      return;

    const input = fields[field];
    if (!input) return;

    const errorSpan = input.parentElement.querySelector(".error");
    const valid = validateField(field);

    if (!valid) {
      isValid = false;
      if (errorSpan) errorSpan.classList.remove("hidden");
      input.setAttribute("aria-invalid", "true");
    } else {
      if (errorSpan) errorSpan.classList.add("hidden");
      input.removeAttribute("aria-invalid");
    }
  });

  if (!validateDiscountCode()) {
    isValid = false;
  }

  orderBtn.disabled = !isValid;
}

paymentRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    togglePaymentFields();
    validateForm();
  });
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    orderBtn.disabled = true;
    invoiceDetails.classList.add("hidden");
    cardDetails.classList.remove("hidden");
    Object.values(fields).forEach((field) => {
      const errorSpan = field.parentElement.querySelector(".error");
      if (errorSpan) errorSpan.classList.add("hidden");
      field.removeAttribute("aria-invalid");
    });
  }, 0);
});

togglePaymentFields();
validateForm();

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();

  if (!orderBtn.disabled) {
    alert("Thank you for ordering!");

    cart.length = 0;
    printCart();
    form.reset();
  }
});

let orderTimer;

function startOrderTimer() {
  clearTimeout(orderTimer);
  orderTimer = setTimeout(
    () => {
      alert("Du är för långsam, beställningen har rensats.");
      cart.length = 0;
      printCart();
      form.reset();
    },
    15 * 60 * 1000,
  );
}
form.addEventListener("input", () => {
  startOrderTimer();
});

document.querySelector("#cart").addEventListener("click", (e) => {
  if (
    e.target.classList.contains("increase-cart-product") ||
    e.target.classList.contains("decrease-cart-product") ||
    e.target.classList.contains("delete-product")
  ) {
    startOrderTimer();
  }
});

if (cart.length > 0) {
  startOrderTimer();
}

function updateOrderSummary() {
  const summaryDiv = document.getElementById("order-summary");
  if (!summaryDiv) return;

  if (cart.length === 0) {
    summaryDiv.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  let subtotal = 0;
  let html = "<ul>";

  cart.forEach((item) => {
    const itemTotal = item.price * item.amount;
    subtotal += itemTotal;
    html += `<li>${item.name} x ${item.amount} - ${itemTotal} kr</li>`;
  });

  html += "</ul>";
  html += `<p>Subtotal: ${subtotal} kr</p>`;

  const discountInput = document.getElementById("discount-code");
  const code = discountInput ? discountInput.value.trim() : "";
  let discount = 0;

  if (code === "SAVE10") {
    discount = subtotal * 0.1;
    html += `<p>Discount (SAVE10): -${Math.round(discount)} kr</p>`;
  }

  const total = subtotal - discount;
  html += `<p><strong>Total: ${Math.round(total)} kr</strong></p>`;

  summaryDiv.innerHTML = html;
}

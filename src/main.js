import './style.scss'

/*
VECKA 1:
1. Skapa en array
2. Knappar, plus/minus
3. Filterknappar för varje kategori
4. Resetbutton
5. Sortering
*/

/* VECKA 2:
#Skapa en "buy"-button i Render-listan och sätt en eventlistener p den. 
#Skapa en "cart" button i html
#Koppla samman plus- och minusknapparna med köp-knappen.
#Få produkterna att visas i html 
#Skapa en knapp "Show Cart" i <header>... också en dölj knapp när den är öppen?
#Cart struktur:
-Är en section med class hidden
-Innehåller en lisa av produkter
-Total summa för alla produkter
-Knappt för att lägga till eller ta bort fler objekt i varukorgen / ta bort helt
#Visa/dölj kundvagnen
#Totalsumma med effekt och timer
#
*/

let cartOpenedManually = false;


//Array för kundkorg
const cart = [];
const cartSection = document.querySelector('#cart'); 



//Array för alla produkter
const productContainer = document.querySelector('#product-list');

const products = [

  //Angry cats
    {
      id: 1,
    name: 'Grumpy Gus',
    price: 180,
    rating: 4,
    category: 'angry cats',
    img: 'Assets/istockphoto-1350191166-1024x1024.jpg'
  },
  {
    id: 2,
    name: 'Furious Fiona',
    price: 200,
    rating: 5,
    category: 'angry cats',
    img: 'Assets/istockphoto-1318688874-1024x1024.jpg'
  },
  {
    id: 3,
    name: 'Mr Scrooge',
    price: 160,
    rating: 3,
    category: 'angry cats',
    img: 'Assets/istockphoto-936176546-1024x1024.jpg'
  },

  //Happy cats
  {
    id: 4,
    name: 'Happy',
    price: 210,
    rating: 5,
    category: 'happy cats',
    img: 'Assets/photo-1543852786-1cf6624b9987.avif'
  },
  {
    id: 5,
    name: 'Joy',
    price: 190,
    rating: 4,
    category: 'happy cats',
    img: 'Assets/istockphoto-492186862-1024x1024.jpg'
  },
  {
    id: 6,
    name: 'Cheerful Charlie',
    price: 200,
    rating: 5,
    category: 'happy cats',
    img: 'Assets/istockphoto-1366347000-1024x1024.jpg'
  },

  //Kittens
  {
    id: 7,
    name: 'Noodle',
    price: 150,
    rating: 5,
    category: 'kittens',
    img: 'Assets/istockphoto-138101629-1024x1024.jpg'
  },
  {
    id: 8,
    name: 'Tiny Tim',
    price: 140,
    rating: 4,
    category: 'kittens',
    img: 'Assets/istockphoto-106519096-1024x1024.jpg'
  },
  {
    id: 9,
    name: 'Bisquit',
    price: 130,
    rating: 4,
    category: 'kittens',
    img: 'Assets/istockphoto-91626487-1024x1024.jpg'
  },
  {
    id: 10,
    name: 'Mittens',
    price: 160,
    rating: 5,
    category: 'kittens',
    img: 'Assets/istockphoto-936350406-1024x1024.jpg'
  },

];

// Render-list, funktion för att rendera produkter 
function renderProducts(list) {
  productContainer.innerHTML = '';
  list.forEach(product => {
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

  const buyButtons = document.querySelectorAll('.buy-btn');
  buyButtons.forEach(btn => {
    btn.addEventListener('click', addProductsToCart);
  });
  setupButtons()
 
}


//SORTETING
const sortMenu = document.getElementById('product-sort'); // Hämta dropdown-elementet
sortMenu.addEventListener('change', sortProducts); //eventlistener


function sortProducts() {
  const selectedSortValue = sortMenu.value; // Funktion

  switch(selectedSortValue) {               // Kolla vilket värde dropdown-menyn 
    case 'low':                            // Om värdet är 'low' (pris lågt till högt)
      const sortedLow = [...products]     // Skapa en kopia av products-arrayen (så originalet inte ändras)
        .sort((a, b) => a.price - b.price); // Sortera kopian på pris i stigande ordning
      renderProducts(sortedLow);           // Visa den sorterade listan i gränssnittet
      break;                              // Avsluta switch-satsen efter denna case

    case 'high':                          // Om värdet är 'high' (pris högt till lågt)
      const sortedHigh = [...products]   // Kopiera produkterna igen
        .sort((a, b) => b.price - a.price); // Sortera på pris i fallande ordning
      renderProducts(sortedHigh);         // Visa den sorterade listan
      break;                             // Avsluta switch

    case 'name':                         // Om värdet är 'name' (sortera på namn)
      const sortedName = [...products]  // Kopiera produkterna
        .sort((a, b) => a.name.localeCompare(b.name)); // Sortera alfabetiskt efter namn
      renderProducts(sortedName);        // Visa den sorterade listan
      break;                            // Avsluta switch

    default:                           // Om inget av ovan stämmer (t.ex. 'all' eller något annat)
      renderProducts(products);        // Visa original-listan utan sortering
      break;                          // Avsluta switch
  }
}



// FILTRERING
const filterProducts = document.querySelector('#product-filter');

filterProducts.addEventListener('change', (event) => {
  const category = event.target.value;
  if (category === 'all') { 
    renderProducts(products);
  } else {
    const filteredProducts = products.filter(product => product.category === category); 
    renderProducts(filteredProducts);
  }
});

const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {
  // Nollställ filter och sortering
  filterProducts.value = 'all';
  sortMenu.value = 'name';

  // Sätt alla antal inputs till 0
  document.querySelectorAll('.currentCount').forEach(input => input.value = 0);

  // Rendera alla produkter
  renderProducts(products);
});



//PLUS OCH MINUS-KNAPPAR
function setupButtons() {
  const minus = document.querySelectorAll('.subtract');
  const plus = document.querySelectorAll('.add');

  minus.forEach(button => {
    button.addEventListener('click', subtract);
  });

  plus.forEach(button => {
    button.addEventListener('click', add);
  });
}

function subtract(event) {
  const btn = event.target;
  const article = btn.parentElement;
  const input = article.querySelector('.currentCount');
  let currentValue = Number(input.value);
  if (currentValue > 0) input.value = currentValue - 1;
}

function add(event) {
  const btn = event.target;
  const article = btn.parentElement;
  const input = article.querySelector('.currentCount');
  let currentValue = Number(input.value);
  input.value = currentValue + 1;
}

renderProducts(products); //Visar alla produkter direkt

//Funktion för att välja antal av ett specifik objekt att lägga till i kassan
 function addProductsToCart(event) {
  const clickedId = Number(event.target.dataset.id);
  const product = products.find(p => p.id === clickedId);

  if (!product) return;

  const inputField = document.querySelector(`#amount-${clickedId}`);
  let amount = Number(inputField.value);

  if (amount < 1) return;

  inputField.value = 0;

  const existing = cart.find(p => p.id === clickedId);

  if (!existing) {
    cart.push({ ...product, amount });
  } else {
    existing.amount += amount;
  }

  printCart();

  if (!cartOpenedManually) {
    showCartTemporarily();
  }
}


function printCart() {
  const cartList = document.querySelector('#cart-list');
  const cartTotal = document.querySelector('#cart-total');

  cartList.innerHTML = ''; // töm listan

  let totalSum = 0;

  cart.forEach((item, index) => {
    totalSum += item.price * item.amount;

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

  // Lägg till checkout-knappen EFTER loopen
  cartList.innerHTML += `<button id="checkout-btn">Go to Checkout</button>`;

  // Koppla eventlistener UTANFÖR loopen
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      document.getElementById('checkout').classList.remove('hidden');
      document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
    });
  }

  cartTotal.textContent = `Total summa: ${totalSum} kr`;

  cartTotal.classList.add('highlight');
  setTimeout(() => {
    cartTotal.classList.remove('highlight');
  }, 500);

  addCartButtonsListeners();
}

function addCartButtonsListeners() {
  const deleteButtons = document.querySelectorAll('button.delete-product');
  deleteButtons.forEach(btn => btn.addEventListener('click', deleteProductFromCart));

  const decreaseButtons = document.querySelectorAll('button.decrease-cart-product');
  decreaseButtons.forEach(btn => btn.addEventListener('click', decreaseProductFromCart));

  const increaseButtons = document.querySelectorAll('button.increase-cart-product');
  increaseButtons.forEach(btn => btn.addEventListener('click', increaseProductFromCart));
}

function decreaseProductFromCart(e) {
  const productId = Number(e.target.dataset.id);
  const product = cart.find(p => p.id === productId);

  if (!product) return;

  if (product.amount > 1) {
    product.amount--;
  } else {
    // Om det blir 0 så ta bort produkten helt
    const index = cart.findIndex(p => p.id === productId);
    if (index > -1) cart.splice(index, 1);
  }

  printCart();
}

function increaseProductFromCart(e) {
  const productId = Number(e.target.dataset.id);
  const product = cart.find(p => p.id === productId);

  if (!product) return;

  product.amount++;
  printCart();
}

function deleteProductFromCart(e) {
  const index = Number(e.target.dataset.id);
  cart.splice(index, 1);
  printCart();
}

//VISA/DÖLJ VARUKORGEN

const toggleCartBtn = document.querySelector('#toggle-cart-btn');


/*PSEUDOKOD
#När användaren klickar på buy:
-Lägg till produkt i cart
-Rendera cart
-Ta bort .hidden från cart (visa)
-Starta timer (2sek kanske)
#När timer är slut:
-Lägg till .hidden på cart (dölj)
*/


function showCart() {
  cartSection.classList.add('visible');
  cartSection.classList.remove('hidden');
}

function hideCart() {
  cartSection.classList.remove('visible');
  setTimeout(() => {
    cartSection.classList.add('hidden');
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


function toggleCartManually() {
  if (cartSection.classList.contains('visible')) {
    hideCart();
    toggleCartBtn.textContent = 'Show Cart';
    cartOpenedManually = false;  
  } else {
    showCart();
    toggleCartBtn.textContent = 'Hide Cart';
    cartOpenedManually = true;   
  }
}


toggleCartBtn.addEventListener('click', toggleCartManually);




//----------------FORMULÄR----------------------------//

const nameRegEx = /^[A-Za-zÅÄÖåäö]{2,}$/;
const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const firstName = document.querySelector('#firstname');
const lastName = document.querySelector('#lastname');
const email = document.querySelector('#email');
const orderBtn = document.querySelector('#orderBtn');

function validateNameField(event) {
  const input = event.target;
  const inputValue = input.value.trim();
  const isValid = nameRegEx.test(inputValue);

  if (isValid) {
    input.nextElementSibling.classList.add('hidden');
  } else {
    input.nextElementSibling.classList.remove('hidden');
  }
  checkFormValidity();
}

function validateEmailField(event) {
  const input = event.target;
  const inputValue = input.value.trim();
  const isValidEmail = emailRegEx.test(inputValue);

  if (isValidEmail) {
    input.nextElementSibling.classList.add('hidden');
  } else {
    input.nextElementSibling.classList.remove('hidden');
  }
  checkFormValidity();
}

function checkFormValidity() {
  const isFirstNameValid = nameRegEx.test(firstName.value.trim());
  const isLastNameValid = nameRegEx.test(lastName.value.trim());
  const isEmailValid = emailRegEx.test(email.value.trim());

  orderBtn.disabled = !(isFirstNameValid && isLastNameValid && isEmailValid);
}

//lyssna på både focusout och input för realtidsvalidering
firstName.addEventListener('focusout', validateNameField);
firstName.addEventListener('input', validateNameField);

lastName.addEventListener('focusout', validateNameField);
lastName.addEventListener('input', validateNameField);

email.addEventListener('focusout', validateEmailField);
email.addEventListener('input', validateEmailField);

checkFormValidity(); //nitiera knappen rätt


orderBtn.addEventListener('click', (e) => {
  e.preventDefault(); 

  //hämta fältvärden
  const firstname = document.getElementById('firstname').value.trim();
  const lastname = document.getElementById('lastname').value.trim();
  const email = document.getElementById('email').value.trim();

  console.log('Order submitted:', { firstname, lastname, email });

});

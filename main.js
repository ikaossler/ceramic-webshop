/*
VECKA 1:
1. Skapa en array
2. Knappar, plus/minus
3. Filterknappar för varje kategori
4. Resetbutton
5. Sortering
*/


//Array
const productContainer = document.querySelector('#product-list');

const products = [
    {
    name: 'Amethyst',
    price: 150,
    rating: 5,
    category: 'healing',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg'
  },
  {
    name: 'Rose Quertz',
    price: 110,
    rating: 4,
    category: 'healing',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Aventurine',
    price: 100,
    rating: 3,
    category: 'healing',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Smoky Quartz',
    price: 130,
    rating: 4,
    category: 'protection',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Obsidian',
    price: 110,
    rating: 4,
    category: 'protection',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Red Jasper',
    price: 140,
    rating: 5,
    category: 'protection',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Citrine',
    price: 160,
    rating: 5,
    category: 'energy',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Carnelian',
    price: 140,
    rating: 4,
    category: 'energy',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Sodalite',
    price: 120,
    rating: 3,
    category: 'energy',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  },
  {
    name: 'Apatite',
    price: 130,
    rating: 3,
    category: 'energy',
    img: 'src/Assets/istockphoto-176071753-1024x1024.jpg',
  }
];

// Funktion för att rendera produkter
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
        <button class="subtract">-</button>
        <input type="number" value="0" class="currentCount">
        <button class="add">+</button>
      </article>
    `;
    productContainer.innerHTML += html;
  });
  setupButtons();
}


//Sorterng av produkter
const sortMenu = document.getElementById('product-sort');

sortMenu.addEventListener('change', (event) => {
  const sortedByName = [...products].sort((a, b) => a.name.localeCompare(b.name));
  renderProducts(sortedByName);
});



// Knappfunktioner plus och minus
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

// Hämta dropdownmeny for filter
const filterProducts = document.querySelector('#product-filter');

// Filtrering
filterProducts.addEventListener('change', (event) => {
  const category = event.target.value;
  if (category === 'all') { 
    renderProducts(products);
  } else {
    const filteredProducts = products.filter(product => product.category === category); 
    renderProducts(filteredProducts);
  }
});


// Rendera alla produkter första gången
renderProducts(products);
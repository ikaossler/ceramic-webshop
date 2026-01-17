/*
Pseudokod:
VECKA 1:
1.Skapa en array
2.Skapa en loop 
3. Skapa + - knapp för  varje produkt 
4. Skapa filtrering 
5. Återställa filter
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
]

//Loop
products.forEach(crystal => {
  const html = `
  <article>
<h2>${crystal.name}</h2>
<img src="${crystal.img}" alt="${crystal.picture}">
 <p>Price: ${crystal.price} kr</p>
      <p>Rating: ${crystal.rating} / 5</p>
      <p>Category: ${crystal.category}</p>
      <button class="subtract">-</button>
<input type="number" value="0" class="currentCount"</input>
<button class="add">+</button>
    </article>
    `;
    productContainer.innerHTML += html;
})

const minus = document.querySelectorAll('.subtract');
const plus = document.querySelectorAll('.add');
const currentCount = document.querySelectorAll('.currentCount');

minus.forEach(button => {
  button.addEventListener('click', subtract);
});

plus.forEach(button => {
  button.addEventListener('click', add);
});

function subtract(event) {
  const btn = event.target; //knappen som klickas
  const article =btn.parentElement; //föräldrarelement (article)
  const input = article.querySelector('.currentCount'); //input i sammma artikel
  
  let currentValue = Number(input.value);
    input.value = currentValue -1; 
}
function add(event) {
    const btn = event.target; //knappen som klickas
  const article =btn.parentElement; //föräldrarelement (article)
  const input = article.querySelector('.currentCount'); //input i sammma artikel
  
  let currentValue = Number(input.value);
    input.value = currentValue +1; 
}
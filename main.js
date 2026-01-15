/*
Pseudokod:
VECKA 1:
1.Skapa en array
2. Skapa en loop
*/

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

products.forEach(crystal => {
  const html = `
  <article>
<h2>${crystal.name}</h2>
<img src="${crystal.img}" alt="${crystal.picture}">
 <p>Price: ${crystal.price} kr</p>
      <p>Rating: ${crystal.rating} / 5</p>
      <p>Category: ${crystal.category}</p>
    </article>
    `;
    productContainer.innerHTML += html;
})

/*
VECKA 1:
1.Skapa en array
Varje produkt är ett objekt med egenskaper:
  - name 
  - price 
  - rating
  - category 
  - image 
2.Skapa totalt 10 produkter i arrayen.
3. Alla produkter ska fördelas i tre olika kategorier
- Vanilj
-Choklad
-Frukt
4. 
*/

const productContainer = document.querySelector('#product-list');

const products = [
    {
    name: 'Chocolate Glaze',
    price: 12,
    rating: 4,
    category: 'chocolate',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg'
  },
    {
    name: 'Chocolate filled',
    price: 20,
    rating: 5,
    category: 'chocolate',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Dark chocolate and hazelnut',
    price: 25,
    rating: 5,
    category: 'chocolate',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Apple and cinnamon',
    price: 12,
    rating: 3,
    category: 'fruit',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Strawberry',
    price: 15,
    rating: 4,
    category: 'fruit',
   img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Blueberry',
    price: 15,
    rating: 4,
    category: 'fruit',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Raspberry',
    price: 15,
    rating: 3,
    category: 'fruit',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },
      {
    name: 'Salted caramel and almond',
    price: 20,
    rating: 5,
    category: 'chocolate',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },

       {
    name: 'Vanilla filled',
    price: 20,
    rating: 4,
    category: 'vanilla',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  },

       {
    name: 'Vanilla glaze',
    price: 15,
    rating: 3,
    category: 'vanilla',
    img: 'src/Assets/istockphoto-184838738-1024x1024.jpg',
  }
]

products.forEach(donut => {
  const html = `
  <article>
<h2>${donut.name}</h2>
<img src="${donut.img}" alt="${donut.picture}">
 <p>Price: ${donut.price} kr</p>
      <p>Rating: ${donut.rating} / 5</p>
      <p>Category: ${donut.category}</p>
    </article>
    `;
    productContainer.innerHTML += html;
})

export async function fetchProducts(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Kunde inte hämta produkter (status ${response.status})`);
  }

  return response.json();
}

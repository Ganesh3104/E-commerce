// Fetch products from backend and show on page
fetch("http://localhost:5000/api/products")
  .then(res => res.json())
  .then(products => {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach(product => {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";

      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.description}</p>
            <p class="fw-bold">₹${product.price}</p>
            <button class="btn btn-primary">Add to Cart</button>
          </div>
        </div>
      `;
      productList.appendChild(col);
    });
  })
  .catch(err => console.error("Error fetching products:", err));

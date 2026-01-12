console.log('index.js loaded');

lucide.createIcons()

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addCart(name, price, image) {
    const product = { id: name, name, price, image };
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }


    saveCart();
    updateCartDisplay();
    alert(name + ' added to cart');
}


function updateNavQuantity() {
  const navQuantity = document.getElementById('quantity');
  if (!navQuantity) return;

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  navQuantity.textContent = totalItems;
}




function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartDisplay() {
   
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (cartItems && cartTotal) {
        cartItems.innerHTML = '';
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-400">Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'flex justify-between items-center bg-white/10 p-4 rounded';
                itemDiv.innerHTML = `
                    <div class="flex items-center gap-4">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
                        <div>
                            <h3 class="text-lg">${item.name}</h3>
                            <p>$${item.price} x ${item.quantity}</p>
                        </div>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700">Remove</button>
                `;
                cartItems.appendChild(itemDiv);
            });
        }
        cartTotal.textContent = getCartTotal().toFixed(2);
    } else {
        console.log('cartItems or cartTotal not found');
    }
}

// Search functionality
const products = [
    {
      name: "White Poppy",
      image: "./assets/images/white poppy.jpg"
    },
    { 
      name: "Red Poppy",
      image: "./assets/images/red poppy.jpg"
    },
    {
      name: "Hibiscus",
      image: "./assets/images/Hibiscus.jpg"
    },
    {
      name: "Purple Lotus",
      image: "./assets/images/purple lotus.jpg"
    },
    {
      name: "Oriental Poppy",
      image: "./assets/images/orient poppy.jpg"
    },
    {
      name: "Sacred Lotus",
      image: "./assets/images/sacred lotus.jpg"
    }
  ];

function searchProduct() {
    const input = document
      .getElementById("searchInput")
      .value.toLowerCase();

    const list = document.getElementById("productList");
    list.innerHTML = "";

    // If search is empty, clear suggestions and run the grid filters
    if (input.trim() === "") {
      list.innerHTML = "";
      filterProducts();
      return;
    }


    const filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(input)
    );

    if (filteredProducts.length === 0) {
      list.innerHTML =
        "<li class='text-white'>No product found</li>";
      return;
    }

    filteredProducts.forEach(product => {
      const li = document.createElement("li");
      li.className =
        "text-white flex items-center gap-4 p-2";
        

      li.innerHTML = `<img 
          src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded"  />
        <span>${product.name}</span>
      `;

      list.appendChild(li);
    });
  }


// Filter products displayed in the grid based on sidebar controls + search
function filterProducts() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const category = document.getElementById('categoryFilter')?.value || 'all';
  const minPrice = document.getElementById('minPrice')?.value || 0;
  const maxPrice = document.getElementById('maxPrice')?.value || Infinity;

  const products = document.querySelectorAll('#products ul li');

  products.forEach(product => {
    const name = product.dataset.name.toLowerCase();
    const price = Number(product.dataset.price);
    const productCategory = product.dataset.category;

    const match =
      name.includes(search) &&
      (category === 'all' || productCategory === category) &&
      price >= minPrice &&
      price <= maxPrice;

    product.style.display = match ? '' : 'none';
  });
}

function clearFilters() {
  const category = document.getElementById('categoryFilter');
  const min = document.getElementById('minPrice');
  const max = document.getElementById('maxPrice');
  if (category) category.value = 'all';
  if (min) min.value = '';
  if (max) max.value = '';
  document.getElementById('searchInput').value = '';
  // clear search suggestions
  const list = document.getElementById('productList');
  if (list) list.innerHTML = '';
  filterProducts();
}


// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', updateCartDisplay);


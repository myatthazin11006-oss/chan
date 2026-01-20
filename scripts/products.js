const products = [
  {
    id: 'PRO1234100',
    image: 'imgs/f3.jpg',
    name: 'Pink Rose',
    quantity: 1,
    price: 520
  },
  {
    id: 'PRO1234101',
    image: 'imgs/f6.jpg',
    name: 'Foxglove',
    quantity: 1,
    price: 480
  },
  {
    id: 'PRO1234102',
    image: 'imgs/fq.jpg',
    name: 'Tulip Flower',
    quantity: 1,
    price: 600
  },
  {
    id: 'PRO1234103',
    image: 'imgs/f5.jpg',
    name: 'Peony Boquet',
    quantity: 1,
    price: 560
  },
  {
    id: 'PRO1234104',
    image: 'imgs/f4.jpg',
    name: 'Daisy Flower',
    quantity: 1,
    price: 450
  },
  {
    id: 'PRO1234105',
    image: 'imgs/f2.jpg',
    name: 'White Lilly Flower',
    quantity: 1,
    price: 570
  },
  {
    id: 'PRO1234106',
    image: 'imgs/f7.jpg',
    name: 'Rose Flower',
    quantity: 1,
    price: 700
  },
  {
    id: 'PRO1234107',
    image: 'imgs/f9.jpg',
    name: 'Pansy Flower',
    quantity: 1,
    price: 550
  }
];

let productsHTML = '';

products.forEach((product) => {
  productsHTML += `
    <div class="pro" data-product-id="${product.id}" data-product-name="${product.name}" data-product-img="${product.image}" data-product-price="${product.price}" data-product-quantity=1 >
      <img src="${product.image}" alt="">
      <div class="des">
        <h5>${product.name}</h5>
        <div class="star">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
        </div>
        <h4>₹ ${product.price}</h4>
      </div>
      <div class="js-add-to-cart cart" 
        data-product-id="${product.id}"
        data-product-name="${product.name}"
        data-product-img="${product.image}"
        data-product-price="${product.price}"
        data-product-quantity="${product.quantity}">
        <i class="fa-solid fa-cart-shopping"></i>
      </div>
    </div>
  `;
});

document.querySelector('.js-pro-cont').innerHTML = productsHTML;

document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    console.log('Button clicked');
    const productId = button.dataset.productId;
    const productName = button.dataset.productName;
    const productImg = button.dataset.productImg;
    const productPrice = button.dataset.productPrice;
    const productQuantity = Number(document.querySelector('.js-single-cart-quantity').value) || Number(button.dataset.productQuantity);

    let matchingItem;

    const cartProducts = JSON.parse(localStorage.getItem('cartProducts')) || [];

    cartProducts.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.productQuantity += productQuantity;
    } else {
      cartProducts.push({
        productId: productId,
        productName: productName,
        productImg: productImg,
        productPrice: productPrice,
        productQuantity: productQuantity
      });
    }

    console.log(cartProducts);
    localStorage.setItem('cartProducts', JSON.stringify(cartProducts));
    load_cart_quantity();
  });
});

document.querySelectorAll('.js-cart-click').forEach((carticon) => {
  carticon.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });
});

document.querySelectorAll('.pro').forEach((product) => {
  product.addEventListener('click', () => {
    const productId = product.dataset.productId;
    const productName = product.dataset.productName;
    const productImage = product.dataset.productImg;
    const productPrice = product.dataset.productPrice;
    const productQuantity = product.dataset.productQuantity;

    console.log({
      id: productId,
      name: productName,
      image: productImage,
      price: productPrice,
      quantity: productQuantity
    });

    const queryParams = new URLSearchParams();
    queryParams.append('id', productId);
    queryParams.append('name', productName);
    queryParams.append('image', productImage);
    queryParams.append('price', productPrice);
    queryParams.append('quantity', productQuantity);

    window.location.href = `product.html?${queryParams.toString()}`;
  });
});

function load_cart_quantity() {
  const cartProducts = JSON.parse(localStorage.getItem('cartProducts')) || [];
  const totalQuantity = cartProducts.reduce((sum, item) => sum + item.productQuantity, 0);
  document.querySelector('.js-shop-quantity').textContent = totalQuantity;
}

load_cart_quantity();

// fa_custom_setup_kit('https://kit.fontawesome.com/yourkitcode.js');

// const bar = document.getElementById('bar');
// const nav = document.getElementById('navbar');

// if(bar){
//     bar.addEventListener("click", () => {
//         nav.style.right=0;
//     })
// }


function show(){
    document.getElementById('navbar').classList.add('active');
}

function remove(){
    document.getElementById('navbar').classList.remove('active');
}
function confirmOrder() {
  // Alert the user that the order has been placed
  alert("Your order has been placed!");

  // Call the function to clear the cart
  clearCartProduct();

  // Redirect to the homepage
  window.location.href = 'home.html';
}



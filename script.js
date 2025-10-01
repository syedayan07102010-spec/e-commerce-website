// Store cart in localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count in header
function updateCartCount() {
  document.querySelectorAll(".cart").forEach(cartDiv => {
    cartDiv.innerHTML = `🛒 <a href="cart.html" style="color:white;text-decoration:none;">Cart (${cart.length})</a>`;
  });
}
updateCartCount();

// Add to cart
document.querySelectorAll(".card button").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let productCard = btn.closest(".card");
    let product = {
      name: productCard.querySelector("h3").innerText,
      price: productCard.querySelector("p").innerText,
      img: productCard.querySelector("img").src
    };
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
  });
});

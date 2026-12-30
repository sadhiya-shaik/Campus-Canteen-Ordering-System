console.log("Food Functions JS is running!");

const cards = document.querySelectorAll(".food-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.classList.add("active");
    });

    card.addEventListener("mouseleave", () => {
        card.classList.remove("active");
    });

});





let cart = [];

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartMessage = document.getElementById("cartMessage");
const orderBtn = document.getElementById("orderBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const headerCartCount = document.getElementById("headerCartCount");

function displayCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    }

    cart.forEach(function(item, index) {

        subtotal += item.price * item.quantity;
        totalQuantity += item.quantity;
        headerCartCount.textContent = totalQuantity;

        let row = document.createElement("div");
        row.className = "cart-row";

        let details = document.createElement("div");

        let name = document.createElement("strong");
        name.textContent = item.name;

        let quantity = document.createElement("small");
        quantity.textContent = "₹" + item.price + " x " + item.quantity;

        details.appendChild(name);
        details.appendChild(quantity);
        row.appendChild(details);
        cartItems.appendChild(row);

    });

    let gstRate = 5;
    let gstAmount = (subtotal * gstRate) / 100;
    let grandTotal = subtotal + gstAmount;

    cartCount.textContent = totalQuantity +(totalQuantity === 1 ? " item" : " items");
    document.getElementById("cartSubtotal").innerText ="₹" + subtotal.toFixed(2);
    document.getElementById("cartGST").innerText ="₹" + gstAmount.toFixed(2);
    cartTotal.innerText ="₹" + grandTotal.toFixed(2);

}

const addButtons = document.querySelectorAll(".add-btn");

console.log("Number of buttons:", addButtons.length);

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        console.log("Button clicked!");

        let foodName = button.dataset.name;
        let foodPrice = Number(button.dataset.price);

        let existingItem = cart.find(function(item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        }
        else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }

        console.log("Current cart:", cart);

        displayCart();

    });

});

orderBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        cartMessage.textContent =
            "Add items to the cart before placing an order.";
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    confirm(
        "Order has been placed successfully.\nTotal amount: ₹" + total
    );

    cart = [];

    cartMessage.textContent =
        "Order placed successfully. Thank You!!";

    displayCart();
});

clearCartBtn.addEventListener("click",function(){
    cart=[];
    alert(
        "Your cart has been cleared" 
    );
    cartMessage.textContent="Your shopping cart has been cleared.";
    displayCart();

});
displayCart();



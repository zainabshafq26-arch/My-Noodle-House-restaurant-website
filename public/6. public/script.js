
let cart = [];

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to your cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>
                    ${item.name} - Rs. ${item.price}
                    × ${item.quantity}
                    = Rs. ${itemTotal}
                </p>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalElement.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some noodles.");
        return;
    }

    let orderDetails = cart.map(item =>
        `${item.name} x ${item.quantity}`
    ).join("\n");

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
        alert("Please enter your name.");
        return;
    }

    const phone = prompt("Enter your phone number:");

    if (!phone || !phone.trim()) {
        alert("Please enter your phone number.");
        return;
    }

    const address = prompt("Enter your delivery address:");

    if (!address || !address.trim()) {
        alert("Please enter your delivery address.");
        return;
    }

    alert(
        "Thank you, " + customerName + "!\n\n" +
        "Your order:\n" + orderDetails +
        "\n\nTotal: Rs. " + total +
        "\n\nPhone: " + phone +
        "\nAddress: " + address +
        "\n\nYour order details are ready!"
    );

    cart = [];
    updateCart();
}

updateCart();

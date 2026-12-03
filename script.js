
// @ts-nocheck

// ======================================
// FOODEASE ONLINE FOOD ORDERING SYSTEM
// ======================================

// Food menu
const foods = [
    {
        id: 1,
        name: "Chicken Burger",
        price: 120,
        description: "Delicious chicken burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        price: 250,
        description: "Hot and cheesy pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 3,
        name: "French Fries",
        price: 80,
        description: "Crispy golden fries",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 4,
        name: "Fried Chicken",
        price: 150,
        description: "Crispy fried chicken",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
        id: 5,
        name: "Pasta",
        price: 180,
        description: "Creamy delicious pasta",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        price: 100,
        description: "Sweet chocolate dessert",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    }
];

// Load saved information
let cart = JSON.parse(
    localStorage.getItem("foodCart")
) || [];

let orders = JSON.parse(
    localStorage.getItem("foodOrders")
) || [];

let reservations = JSON.parse(
    localStorage.getItem("foodReservations")
) || [];

// Save data
function saveCart() {
    localStorage.setItem("foodCart", JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem("foodOrders", JSON.stringify(orders));
}

function saveReservations() {
    localStorage.setItem(
        "foodReservations",
        JSON.stringify(reservations)
    );
}

// Display food menu
function displayMenu() {

    const foodList = document.getElementById("foodList");

    const search = document.getElementById("foodSearch")
        .value.toLowerCase();

    foodList.innerHTML = "";

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(search)
    );

    filteredFoods.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        const image = document.createElement("img");

        image.className = "food-image";
        image.src = food.image;
        image.alt = food.name;

        image.onerror = function() {
            this.style.display = "none";
        };

        const info = document.createElement("div");

        info.className = "food-info";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const description = document.createElement("p");
        description.textContent = food.description;

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = "₱" + food.price.toFixed(2);

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.onclick = function() {
            addToCart(food.id);
        };

        info.append(
            name,
            description,
            price,
            button
        );

        card.append(image, info);

        foodList.appendChild(card);

    });

    if (filteredFoods.length === 0) {
        foodList.textContent = "No food found.";
    }
}

// Add food to cart
function addToCart(id) {

    const food = foods.find(f => f.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(food.name + " added to cart!");
}

// Display shopping cart
function displayCart() {

    const cartList = document.getElementById("cartList");

    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const row = document.createElement("tr");

        const values = [
            item.name,
            "₱" + item.price.toFixed(2),
            item.quantity,
            "₱" + subtotal.toFixed(2)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const remove = document.createElement("button");

        remove.textContent = "Remove";
        remove.className = "remove-btn";

        remove.onclick = function() {
            removeFromCart(index);
        };

        actionCell.appendChild(remove);
        row.appendChild(actionCell);

        cartList.appendChild(row);

    });

    if (cart.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "Your cart is empty.";

        row.appendChild(cell);
        cartList.appendChild(row);
    }

    document.getElementById("total").textContent =
        "Total: ₱" + total.toFixed(2);
}

// Remove item
function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// Place food order
document.getElementById("orderForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    const customer = document.getElementById("customerName")
        .value.trim();

    const phone = document.getElementById("customerPhone")
        .value.trim();

    const address = document.getElementById("customerAddress")
        .value.trim();

    const payment = document.getElementById("payment").value;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const order = {
        id: "ORD-" + Date.now(),
        customer: customer,
        phone: phone,
        address: address,
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity
        })),
        total: total,
        payment: payment,
        status: "Pending",
        date: new Date().toLocaleString()
    };

    orders.push(order);

    saveOrders();

    cart = [];

    saveCart();

    displayCart();
    displayOrders();

    this.reset();

    alert("Order placed successfully!\nOrder ID: " + order.id);

});

// Display orders
function displayOrders() {

    const orderList = document.getElementById("orderList");

    orderList.innerHTML = "";

    orders.forEach(order => {

        const row = document.createElement("tr");

        const values = [
            order.id,
            order.customer,
            order.items.map(item =>
                item.name + " x" + item.quantity
            ).join(", "),
            "₱" + order.total.toFixed(2),
            order.payment,
            order.status
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        orderList.appendChild(row);

    });

    if (orders.length === 0) {
        orderList.innerHTML =
            '<tr><td colspan="6">No orders yet.</td></tr>';
    }
}

// Set minimum reservation date
const reserveDate = document.getElementById("reserveDate");

reserveDate.min = new Date().getFullYear() + "-" +
    String(new Date().getMonth() + 1).padStart(2, "0") +
    "-" + String(new Date().getDate()).padStart(2, "0");

// Make table reservation
document.getElementById("reservationForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const reservation = {
        name: document.getElementById("reserveName").value.trim(),
        phone: document.getElementById("reservePhone").value.trim(),
        guests: Number(document.getElementById("guests").value),
        date: document.getElementById("reserveDate").value,
        time: document.getElementById("reserveTime").value,
        request: document.getElementById("specialRequest").value,
        status: "Pending"
    };

    if (reservation.guests < 1 || reservation.guests > 30) {
        alert("Please enter 1 to 30 guests.");
        return;
    }

    if (reservation.date < getToday()) {
        alert("Please select today or a future date.");
        return;
    }

    reservations.push(reservation);

    saveReservations();

    displayReservations();

    this.reset();

    alert("Table reservation submitted successfully!");

});

// Get current date
function getToday() {

    const now = new Date();

    return now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");
}

// Display reservations
function displayReservations() {

    const reservationList =
        document.getElementById("reservationList");

    reservationList.innerHTML = "";

    reservations.forEach((r, index) => {

        const row = document.createElement("tr");

        const values = [
            r.name,
            r.guests,
            r.date,
            r.time,
            r.status
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const cancel = document.createElement("button");

        cancel.textContent = "Cancel";
        cancel.className = "cancel-btn";

        cancel.onclick = function() {
            cancelReservation(index);
        };

        actionCell.appendChild(cancel);

        row.appendChild(actionCell);

        reservationList.appendChild(row);

    });

    if (reservations.length === 0) {
        reservationList.innerHTML =
            '<tr><td colspan="6">No reservations yet.</td></tr>';
    }
}

// Cancel reservation
function cancelReservation(index) {

    if (confirm("Are you sure you want to cancel this reservation?")) {

        reservations.splice(index, 1);

        saveReservations();

        displayReservations();

        alert("Reservation cancelled successfully!");

    }
}

// Load everything when website opens
displayMenu();
displayCart();
displayOrders();
displayReservations();

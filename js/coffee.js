let coffeeData = [];
let currentIndex = 0;
let itemsInList = 0;
const itemsPerPage = 3;
const coffeeContainer = document.getElementById("coffeeContainer");
const itemCount = document.getElementById("itemCount");

// Fetch data from the JSON file
fetch('json/coffeeData.json')
    .then(response => response.json()) // Parse JSON
    .then(data => {
        coffeeData = data; // Assign the fetched data to coffeeData
        displayCoffees(); // Call displayCoffees after loading data
    })
    .catch(error => console.error('Error loading coffee data:', error));

function displayCoffees() {
    coffeeContainer.innerHTML = ""; // Clear current items
    const start = currentIndex;
    const end = start + itemsPerPage;
    const currentCoffees = coffeeData.slice(start, end);

    currentCoffees.forEach(coffee => {
        const coffeeItem = document.createElement("div");
        coffeeItem.classList.add("coffee-item");

        coffeeItem.innerHTML = `
            <img src="${coffee.img}" alt="${coffee.name}">
            <h3>${coffee.name}</h3>
            <button onclick="addToOrder('${coffee.name}')">Order Now</button>
        `;

        coffeeContainer.appendChild(coffeeItem);
    });


}


document.getElementById("nextButton").addEventListener("click", () => {
    if (currentIndex + itemsPerPage < coffeeData.length) {
        currentIndex += itemsPerPage;
        displayCoffees();
    }
});

document.getElementById("prevButton").addEventListener("click", () => {
    if (currentIndex - itemsPerPage >= 0) {
        currentIndex -= itemsPerPage;
        displayCoffees();
    }
});

const orderPopup = document.getElementById("orderPopup");
const closePopupButton = document.getElementById("closePopupButton");
const popupDetails = document.getElementById("popupDetails");  
const clearOrderButton = document.getElementById("clearOrderButton");

let order = {}; // Object to hold the coffee names and their counts


function addToOrder(coffeeName) {
    // Find the coffee in the coffeeData array to get its price
    const coffee = coffeeData.find(c => c.name === coffeeName);

    if (order[coffeeName]) {
        order[coffeeName].quantity++;
    } else {
        order[coffeeName] = {
            quantity: 1,
            price: coffee.price
        };
    }
    orderPopup.style.display = "block";

    // Update the small `orderPopup` with item quantities
    updateOrderPopup();

    // Update the larger `cartPopup` with item quantities and prices
    updateCartPopup();
}

function updateOrderPopup() {
    let orderDetails = "<ul>";
    for (let coffee in order) {
        orderDetails += `<li>${coffee}: ${order[coffee].quantity}</li>`;
    }
    orderDetails += "</ul>";

    // Update the small popup with the coffee names and quantities
    popupDetails.innerHTML = `<p>Your order:</p>${orderDetails}`;
}



// Function to close the popup when the 'X' button is clicked
closePopupButton.addEventListener("click", () => {
    orderPopup.style.display = "none";
});

document.getElementById("clearOrderButton").addEventListener("click", () => {
    // Clear the order object completely
    order = {}; 
    
    // Reset the itemsInList variable to 0
    itemsInList = 0; 
    
    // Clear the order details in the popup
    popupDetails.innerHTML = "<p>Your order has been cleared.</p>";

     // Clear the order details in the cart pop-up
     document.getElementById("orderList").innerHTML = ""; // Clear the order list
     document.getElementById("totalItems").innerText = "Total Items: 0"; // Reset total items
     document.getElementById("totalPrice").innerText = "Total Price: $0"; // Reset total price

});


// Cart pop up functionality

const cartButton = document.getElementById("cartButton");
const cartPopup = document.getElementById("cartPopup");

// When clicked, show the popup
cartButton.addEventListener("click", function () {
  cartPopup.style.display = "flex"; // Show the popup
});

//When clicked outside the popup, hide it
cartPopup.addEventListener("click", function (event) {
  if (event.target === cartPopup) {
    cartPopup.style.display = "none"; // Hide the popup
  }
});

function updateCartPopup() {
    let orderDetails = "";
    let totalPrice = 0;
    let totalItems = 0;

    for (let coffee in order) {
        const coffeeDetails = order[coffee];
        const coffeeTotal = coffeeDetails.quantity * coffeeDetails.price;
        totalPrice += coffeeTotal;
        totalItems += coffeeDetails.quantity;

        orderDetails += `
             <li>
                <span>${coffee}</span> 
                <span>$${coffeeTotal.toFixed(2)}</span>
                <span>
                    <button class="quantity-btn" onclick="decreaseQuantity('${coffee}')">−</button>
                    <span class="quantity-value">${coffeeDetails.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity('${coffee}')">+</button>
                </span>
            </li>
        `;
    }

    // Update the order list and summary in the cart popup
    document.getElementById("orderList").innerHTML = orderDetails;
    document.getElementById("totalItems").innerText = `Total Items: ${totalItems}`;
    document.getElementById("totalPrice").innerText = `Total Price: $${totalPrice.toFixed(2)}`;

    updateOrderPopup(); // Update the small popup with the coffee names and quantities
}

function increaseQuantity(coffeeName) {
    if (order[coffeeName]) {
        order[coffeeName].quantity++;
        updateCartPopup(); // Refresh the cart popup with updated quantities
    }
}

function decreaseQuantity(coffeeName) {
    if (order[coffeeName] && order[coffeeName].quantity > 1) {
        order[coffeeName].quantity--;
        updateCartPopup(); // Refresh the cart popup with updated quantities
    } else if (order[coffeeName] && order[coffeeName].quantity === 1) {
        // If quantity is 1, remove the item from the order
        delete order[coffeeName];
        updateCartPopup();
    }
}





// Checkout modal

// Get elements
const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeModalButton = document.getElementById("closeModalButton");

// Show the checkout modal when the Checkout button is clicked
checkoutButton.addEventListener("click", function () {
    checkoutModal.classList.add("show"); // Add 'show' class to display modal
});

// Close the modal when the 'X' button is clicked
closeModalButton.addEventListener("click", function () {
    checkoutModal.classList.remove("show"); // Remove 'show' class to hide modal
});

// Initial load
displayCoffees();


// book a table


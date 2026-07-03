// ====================================
// Check Login
// ====================================

const loggedIn = localStorage.getItem("loggedIn");

if (loggedIn !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
}

// ====================================
// Load User Data
// ====================================

const user = JSON.parse(localStorage.getItem("user"));

if (user) {

    document.getElementById("username").innerText = user.name;

    document.getElementById("welcomeName").innerText = user.name.split(" ")[0];

    document.getElementById("usercollege").innerText = user.college;

}

// ====================================
// Logout
// ====================================

function logout() {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        localStorage.removeItem("loggedIn");

        localStorage.removeItem("user");

        alert("Logged out successfully!");

        window.location.href = "login.html";

    }

}

// ====================================
// Dynamic Statistics
// ====================================

// User Products
const userProducts = JSON.parse(localStorage.getItem("userProducts")) || [];

// Wishlist
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Update Statistics
const statCards = document.querySelectorAll(".card");

if(statCards.length >= 4){

    // Listings
    statCards[0].querySelector("h2").innerText = userProducts.length;

    // Wishlist
    statCards[1].querySelector("h2").innerText = wishlist.length;

    // Purchases (Static)
    statCards[2].querySelector("h2").innerText = 3;

    // Earnings
    let earnings = 0;

    userProducts.forEach(product => {

        const amount = parseInt(product.price.replace("₹",""));

        if(!isNaN(amount)){
            earnings += amount;
        }

    });

    statCards[3].querySelector("h2").innerText = "₹" + earnings;

}

console.log("Profile Loaded Successfully");
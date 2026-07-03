// ======================================
// Load Selected Product
// ======================================

const product = JSON.parse(localStorage.getItem("selectedProduct"));

// If no product is selected, go back to products page
if (!product) {
    alert("No product selected!");
    window.location.href = "products.html";
}

// ======================================
// Display Product Details
// ======================================

document.getElementById("productImage").src = product.image;

document.getElementById("productImage").alt = product.name;

document.getElementById("productName").innerText = product.name;

document.getElementById("productPrice").innerText = product.price;

document.getElementById("productCollege").innerText = product.college;

// If description exists, use it
if(product.description){

    document.getElementById("productDescription").innerText =
    product.description;

}

// ======================================
// Contact Seller
// ======================================

function contactSeller(){

    alert(
`Seller Details

Name : Sumanth Siliveru

Email : siliverusumanth7@gmail.com

College : Institute of Aeronautical Engineering

Phone : +91 9876543210`
    );

}

// ======================================
// Wishlist
// ======================================

function addWishlist(){

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(item => item.id === product.id);

    if(exists){

        alert("Product already exists in Wishlist ❤️");

        return;

    }

    wishlist.push(product);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    alert("Product Added To Wishlist ❤️");

}

// ======================================
// Related Products Click
// ======================================

const relatedCards =
document.querySelectorAll(".related-card");

relatedCards.forEach(card=>{

card.addEventListener("click",()=>{

window.location.href="products.html";

});

});

// ======================================
// Console
// ======================================

console.log("Product Details Loaded Successfully");
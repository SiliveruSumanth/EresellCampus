// ==========================================
// Load Wishlist
// ==========================================

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const container =
document.getElementById("wishlistContainer");

// ==========================================
// Display Wishlist
// ==========================================

function loadWishlist(){

    container.innerHTML = "";

    // Empty Wishlist

    if(wishlist.length === 0){

        container.innerHTML = `

        <div class="empty">

            <i class="fa-solid fa-heart-crack"></i>

            <h2>Your Wishlist is Empty</h2>

            <p>

                Browse products and add your favourite items.

            </p>

            <br>

            <a href="products.html">

                <button class="remove-btn">

                    Browse Products

                </button>

            </a>

        </div>

        `;

        return;

    }

    // Display Products

    wishlist.forEach((product,index)=>{

        container.innerHTML += `

        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <div class="card-content">

                <h3>${product.name}</h3>

                <p class="price">${product.price}</p>

                <p class="college">

                    ${product.college}

                </p>

                <button
                class="remove-btn"
                onclick="removeWishlist(${index})">

                Remove

                </button>

            </div>

        </div>

        `;

    });

}

// ==========================================
// Remove Product
// ==========================================

function removeWishlist(index){

    const confirmDelete = confirm(

        "Remove this product from Wishlist?"

    );

    if(confirmDelete){

        wishlist.splice(index,1);

        localStorage.setItem(

            "wishlist",

            JSON.stringify(wishlist)

        );

        loadWishlist();

    }

}

// ==========================================
// Initial Load
// ==========================================

loadWishlist();

// ==========================================
// Console
// ==========================================

console.log("Wishlist Loaded Successfully");
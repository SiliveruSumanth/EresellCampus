// ==========================================
// Default Products
// ==========================================

const defaultProducts = [

{
    id:1,
    name:"Engineering Mechanics Book",
    price:"₹250",
    college:"IARE Hyderabad",
    image:"images/products/book.jpg",
    category:"Books",
    description:"Engineering Mechanics textbook in good condition."
},

{
    id:2,
    name:"Dell Inspiron Laptop",
    price:"₹18,000",
    college:"IARE Hyderabad",
    image:"images/products/laptop.jpg",
    category:"Electronics",
    description:"Dell Inspiron laptop, 8GB RAM, 512GB SSD."
},

{
    id:3,
    name:"Study Chair",
    price:"₹1200",
    college:"IARE Hyderabad",
    image:"images/products/chair.jpg",
    category:"Furniture",
    description:"Comfortable study chair."
},

{
    id:4,
    name:"Hero Sprint Cycle",
    price:"₹3500",
    college:"IARE Hyderabad",
    image:"images/products/cycle.jpg",
    category:"Cycle",
    description:"Hero Sprint bicycle in excellent condition."
},

{
    id:5,
    name:"Casio Calculator",
    price:"₹650",
    college:"IARE Hyderabad",
    image:"images/products/calculator.jpg",
    category:"Electronics",
    description:"Casio scientific calculator."
},

{
    id:6,
    name:"Boat Airdopes",
    price:"₹899",
    college:"IARE Hyderabad",
    image:"images/products/earbuds.jpg",
    category:"Electronics",
    description:"Boat Airdopes wireless earbuds."
},

{
    id:7,
    name:"Wildcraft Backpack",
    price:"₹700",
    college:"IARE Hyderabad",
    image:"images/products/backpack.jpg",
    category:"Bags",
    description:"Wildcraft backpack in very good condition."
},

{
    id:8,
    name:"Lab Coat",
    price:"₹300",
    college:"IARE Hyderabad",
    image:"images/products/labcoat.jpg",
    category:"Others",
    description:"White laboratory coat."
}

];

// ==========================================
// Load User Products
// ==========================================

let userProducts = JSON.parse(localStorage.getItem("userProducts")) || [];

// Merge Products

let products = [...defaultProducts, ...userProducts];

const container = document.getElementById("productContainer");

// ==========================================
// Display Products
// ==========================================

function displayProducts(list){

    container.innerHTML="";

    if(list.length===0){

        container.innerHTML=`
        <h2 style="text-align:center;width:100%;">
        No Products Found
        </h2>
        `;

        return;

    }

    list.forEach(product=>{

        container.innerHTML+=`

        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <div class="card-content">

                <h3>${product.name}</h3>

                <p class="price">${product.price}</p>

                <p class="college">${product.college}</p>

                <div class="buttons">

                    <button class="view"
                    onclick="viewProduct(${product.id})">

                    View

                    </button>

                    <button class="wish"
                    onclick="addWishlist(${product.id})">

                    ❤

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

displayProducts(products);

// ==========================================
// Search
// ==========================================

const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase();

const filtered = products.filter(product=>

product.name.toLowerCase().includes(value)

);

displayProducts(filtered);

});

}

// ==========================================
// View Product
// ==========================================

function viewProduct(id){

const selected = products.find(product=>product.id===id);

localStorage.setItem(

"selectedProduct",

JSON.stringify(selected)

);

window.location.href="product.html";

}

// ==========================================
// Wishlist
// ==========================================

function addWishlist(id){

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const selected = products.find(product=>product.id===id);

const exists = wishlist.find(item=>item.id===id);

if(exists){

alert("Already in Wishlist ❤️");

return;

}

wishlist.push(selected);

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

alert("Added to Wishlist ❤️");

}

// ==========================================
// Console
// ==========================================

console.log("Products Loaded Successfully");
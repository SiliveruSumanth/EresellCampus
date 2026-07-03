// ===============================
// Featured Products
// ===============================

const products = [

{
id:1,
name:"Engineering Mechanics Book",
price:"₹250",
college:"IARE Hyderabad",
image:"images/products/book.jpg"
},

{
id:2,
name:"Dell Inspiron Laptop",
price:"₹18,000",
college:"IARE Hyderabad",
image:"images/products/laptop.jpg"
},

{
id:3,
name:"Study Chair",
price:"₹1200",
college:"IARE Hyderabad",
image:"images/products/chair.jpg"
},

{
id:4,
name:"Hero Sprint Cycle",
price:"₹3500",
college:"IARE Hyderabad",
image:"images/products/cycle.jpg"
},

{
id:5,
name:"Casio Calculator",
price:"₹650",
college:"IARE Hyderabad",
image:"images/products/calculator.jpg"
},

{
id:6,
name:"Boat Airdopes",
price:"₹899",
college:"IARE Hyderabad",
image:"images/products/earbuds.jpg"
}

];

// ===============================
// Load Products
// ===============================

const productGrid = document.getElementById("productGrid");

function loadProducts(list){

    if(!productGrid) return;

    productGrid.innerHTML = "";

    list.forEach(product=>{

        productGrid.innerHTML += `

        <div class="product-card" onclick="viewProduct(${product.id})">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-price">${product.price}</p>

                <p class="product-college">${product.college}</p>

            </div>

        </div>

        `;

    });

}

loadProducts(products);

// ===============================
// Search
// ===============================

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

    const value = searchInput.value.toLowerCase();

    const filtered = products.filter(product=>

        product.name.toLowerCase().includes(value)

    );

    loadProducts(filtered);

});

}

// ===============================
// View Product
// ===============================

function viewProduct(id){

    const selected = products.find(product=>product.id===id);

    localStorage.setItem(

        "selectedProduct",

        JSON.stringify(selected)

    );

    window.location.href="product.html";

}

console.log("CampusResell Loaded Successfully");
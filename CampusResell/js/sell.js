// ======================================
// Sell Form
// ======================================

const sellForm = document.getElementById("sellForm");

sellForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // =============================
    // Get Form Values
    // =============================

    const name = document.getElementById("name").value.trim();

    const price = document.getElementById("price").value.trim();

    const category = document.getElementById("category").value;

    const image = document.getElementById("image").value.trim();

    const description = document.getElementById("description").value.trim();

    // =============================
    // Validation
    // =============================

    if (
        name === "" ||
        price === "" ||
        image === "" ||
        description === ""
    ) {

        alert("Please fill all the fields.");

        return;

    }

    // =============================
    // New Product
    // =============================

    const product = {

        id: Date.now(),

        name: name,

        price: "₹" + price,

        category: category,

        image: image,

        description: description,

        college: "IARE Hyderabad"

    };

    // =============================
    // Get Existing Products
    // =============================

    let userProducts =
        JSON.parse(localStorage.getItem("userProducts")) || [];

    // =============================
    // Save Product
    // =============================

    userProducts.push(product);

    localStorage.setItem(
        "userProducts",
        JSON.stringify(userProducts)
    );

    // =============================
    // Success Message
    // =============================

    alert("🎉 Product Added Successfully!");

    // Reset Form

    sellForm.reset();

    // Redirect

    window.location.href = "products.html";

});

// ======================================
// Console
// ======================================

console.log("Sell Page Loaded Successfully");
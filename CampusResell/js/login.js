// ===============================
// Default User
// ===============================

const defaultUser = {

    name: "Sumanth Siliveru",

    email: "siliverusumanth7@gmail.com",

    password: "Sumanth@2006",

    college: "Institute of Aeronautical Engineering (IARE)",

    course: "B.Tech - CSE",

    phone: "+91 9876543210"

};

// ===============================
// Login Form
// ===============================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const message = document.getElementById("message");

    // Validate Login

    if (
        email === defaultUser.email &&
        password === defaultUser.password
    ) {

        // Save Login Status

        localStorage.setItem("loggedIn", "true");

        localStorage.setItem("user", JSON.stringify(defaultUser));

        message.style.color = "green";

        message.innerHTML = "Login Successful! Redirecting...";

        setTimeout(() => {

            window.location.href = "profile.html";

        }, 1200);

    } else {

        message.style.color = "red";

        message.innerHTML = "Invalid Email or Password";

    }

});

// ===============================
// Auto Redirect
// ===============================

if (localStorage.getItem("loggedIn") === "true") {

    console.log("User Already Logged In");

}
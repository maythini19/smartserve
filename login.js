document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    let userId = document.getElementById("userId").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;

    if (userId === "" || password === "") {
        alert("Please enter User ID and Password ❌");
        return;
    }

    alert("Login Successfully ✅");

    // frontend redirect (future backend can replace this)
    window.location.href = "next.html";
});
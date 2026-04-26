async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const res = await fetch("/api/admin/login", {
        method:"POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });
    const data = await res.json();
    if (data.success) {
        //saves token so that admin pannel knows that you're logged in
        localStorage.setItem("adminToken", data.token);
        window.location.href = "/admin.html"; 
    } else {
        document.getElementById("error-msg").textContent = "invalid Credentials!";
        
    }
}
fetch("http://localhost:8080/api/users/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  })
})
.then(res => {
  if (!res.ok) throw new Error("Login failed");
  return res.json();
})
.then(user => {
  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "dashboard.html";
})
.catch(err => alert("Invalid email or password"));

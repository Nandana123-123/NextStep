const API = "http://localhost:5000/api";

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  localStorage.setItem("user", JSON.stringify(data));

  window.location.href = "dashboard.html";
}

// SHOW PASSWORD
function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

// DOMAINS
function showDomains() {
  const stream = document.getElementById("stream").value;

  let domains = [];

  if (stream === "Science") {
    domains = ["Engineering", "Medical", "IT"];
  } else if (stream === "Commerce") {
    domains = ["BBA", "Finance"];
  } else {
    domains = ["Arts", "Design"];
  }

  document.getElementById("domains").innerHTML =
    domains.map(d => `<button onclick="goToSearch()">${d}</button>`).join("");
}

function goToSearch() {
  window.location.href = "colleges.html";
}

// SEARCH COLLEGES
async function search() {
  const course = document.getElementById("course").value;
  const city = document.getElementById("city").value;

  const res = await fetch(`${API}/colleges?city=${city}&course=${course}`);
  const data = await res.json();

  document.getElementById("results").innerHTML =
    data.map(c => `
      <div class="card">
        <h3>${c.name}</h3>
        <p>${c.city}</p>
        <p>⭐ ${c.rating}</p>
        <a href="${c.website}" target="_blank">Visit Website</a>
      </div>
    `).join("");
}
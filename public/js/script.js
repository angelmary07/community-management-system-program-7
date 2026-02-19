async function loadComplaints() {
  const response = await fetch("/api/complaints");
  const complaints = await response.json();

  const list = document.getElementById("complaintsList");
  if (!list) return;

  list.innerHTML = "";

  complaints.forEach(c => {
    const item = document.createElement("div");
    item.className = "card";
    item.innerHTML = `
      <h3>${c.issue}</h3>
      <p><b>Raised By:</b> ${c.name}</p>
      <p><b>Status:</b> ${c.status}</p>
    `;
    list.appendChild(item);
  });
}

async function submitComplaint(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const issue = document.getElementById("issue").value;

  const response = await fetch("/api/complaints", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, issue })
  });

  const result = await response.json();
  alert(result.message);

  document.getElementById("complaintForm").reset();
  loadComplaints();
}

async function loadRatings() {
  const response = await fetch("/api/ratings");
  const ratings = await response.json();

  const ratingsBox = document.getElementById("ratingsBox");
  if (!ratingsBox) return;

  ratingsBox.innerHTML = `
    <div class="card"><h3>Cleanliness ⭐</h3><p>${ratings.cleanliness}/5</p></div>
    <div class="card"><h3>Security ⭐</h3><p>${ratings.security}/5</p></div>
    <div class="card"><h3>Maintenance ⭐</h3><p>${ratings.maintenance}/5</p></div>
    <div class="card"><h3>Events ⭐</h3><p>${ratings.events}/5</p></div>
  `;
}

async function submitContact(event) {
  event.preventDefault();

  const name = document.getElementById("cname").value;
  const email = document.getElementById("cemail").value;
  const message = document.getElementById("cmessage").value;

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message })
  });

  const result = await response.json();
  alert(result.message);

  document.getElementById("contactForm").reset();
}

window.onload = () => {
  loadComplaints();
  loadRatings();
};

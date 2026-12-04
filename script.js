const loadBtn = document.getElementById("load-btn");
const statusEl = document.getElementById("status");
const usersListEl = document.getElementById("users-list");

function renderUserCard(user) {
  const card = document.createElement("div");
  card.className = "user-card";

  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const city = user.location.city;
  const postcode = user.location.postcode;
  const phone = user.phone;

  card.innerHTML = `
    <img src="${user.picture.large}" alt="${fullName}">
    <p><strong>Name:</strong> ${fullName}</p>
    <p><strong>City:</strong> ${city}</p>
    <p><strong>Postcode:</strong> ${postcode}</p>
    <p><strong>Phone:</strong> ${phone}</p>
  `;

  usersListEl.appendChild(card);
}

function fetchRandomUser() {
  statusEl.textContent = "Завантаження...";
  statusEl.className = "status";

  fetch("https://randomuser.me/api")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      const user = data.results && data.results[0];
      if (!user) {
        throw new Error("Порожня відповідь API");
      }
      renderUserCard(user);
      statusEl.textContent = "success!";
      statusEl.className = "status success";
    })
    .catch((error) => {
      statusEl.textContent = `Помилка завантаження: ${error.message}`;
      statusEl.className = "status error";
    });
}

loadBtn.addEventListener("click", fetchRandomUser);
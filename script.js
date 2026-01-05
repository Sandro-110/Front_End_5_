    const button = document.getElementById("Button");
    const usersList = document.getElementById("users");

    async function fetchUsers() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        usersList.innerHTML = "";

        users.forEach(user => {
const li = document.createElement("li");
li.innerHTML = `
  <strong class="user-name">${user.name}</strong><br />
  Username: ${user.username}<br />
  ID: ${user.id}<br />
  Email: ${user.email}<br /><br />

  <strong>Address</strong><br />
  Street: ${user.address.street}<br />
  Suite: ${user.address.suite}<br />
  City: ${user.address.city}<br />
  Zipcode: ${user.address.zipcode}<br /><br />

  <strong>Geo</strong><br />
  Lat: ${user.address.geo.lat}<br />
  Lng: ${user.address.geo.lng}<br /><br />

  Phone: ${user.phone}<br />
  Website: ${user.website}<br /><br />

  <strong>Company</strong><br />
  Name: ${user.company.name}<br />
  Catch Phrase: ${user.company.catchPhrase}<br />
  BS: ${user.company.bs}
`;

          usersList.appendChild(li);
        });
      } catch (error) {
        console.error("შეცდომა მონაცემების მიღებისას:", error);
      }
    }

    button.addEventListener("click", fetchUsers);
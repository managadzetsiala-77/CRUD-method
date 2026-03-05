const API_URL = "http://localhost:3000/users";

//read all users
async function getUsera() {
  try {
    const respons = await fetch(API_URL);
    const data = await respons.json();
    return data;
  } catch (error) {
    console.error("Something went wrong !!!", error);
    console.log([]);
  }
}
// getUsera()

//get user by id
async function getUserById(id) {
  try {
    const respons = await fetch(`${API_URL}/${id}`);
    const data = await respons.json();
    return data;
  } catch (error) {
    console.error("Something went wrong !!!", error);
    console.log(null);
  }
}
// getUserById(8)

//create new user
async function createUser(user) {
  try {
    const respons = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const data = await respons.json();
    return data;
  } catch (error) {
    console.error("Something went wrong !!!", error);
    console.log(null);
  }
}

const user1 = {
  id: crypto.randomUUID(),
  name: "Tornike",
  surname: "Tornike12",
  email: "Tornike.carter@example.com",
};

//ახალი უსერის შექმნა
// setTimeout(() => {
//   createUser(user1);
// }, 10000);

//უსერის განახლება

async function updateUser(id, user) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Something went wrong !!!", error);
    console.log(null);
  }
}

let updatedUser = {
  name: "goga",
  surname: "vashakidze",
  email: "goga.vashakidze@example.com",
};
//setTimeout(() => {
//   updateUser(1, updatedUser);
//}, 10000);

//user delete
async function deleteUser(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Something went wrong !!!", error);
    console.log(null);
  }
}
//  setTimeout(() => {
//     deleteUser(9)
//  }, 10000)

async function renderUsers() {
  const usersList = document.querySelector(".users-list");
  let users = await getUsera();

  usersList.innerHTML = users
    .map(
      (user) => `
        <li class="user-item" data-id="${user.id}">
          <div class="user-info">
            <div class="user-name">${user.name}</div>
            <div class="user-email">${user.email}</div>
            <div class="user-id">ID: ${user.id}</div>
          </div>
          <div class="user-actions">
          <button class="btn btn-edit" data-user-id="${user.id}" >edit</button>
          <button class="btn btn-delete" data-user-id="${user.id}">Delete</button>
          </div>
        </li>
`
    )
    .join("");
}
// gvimatebs axal users
document.querySelector("#addUserForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;

  const newUser = {
    id: crypto.randomUUID(),
    name: name,
    email: email,
  };
  const createdUser = await createUser(newUser);

  if (createdUser) {
    console.log("User creatsd", createdUser);
    document.querySelector("#addUserForm").reset();
    await renderUsers();
  }
});

//handle edit user
async function handleEditUser(id) {
  const user = await getUserById(id);

  if (user) {
    document.querySelector("#addFormSection").style.display = "none";
    document.querySelector("#editFormSection").style.display = "block";
    document.querySelector("#editName").value = user.name;
    document.querySelector("#editEmail").value = user.email;
    document.querySelector("#editUserId").value = user.id;
  }
}
document
  .querySelector("#editUserForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.querySelector("#editName").value;
    const email = document.querySelector("#editEmail").value;
    const userId = document.querySelector("#editUserId").value;
    const updatedUser = {
      id: user1,
      name: name,
      email: email,
    };
    const result = await updateUser(userId, updatedUser);
  });

//pasuxs agebs useris WaSlaze
async function handleDeleteUser(id) {
  if (confirm("Are you sure you want delete this user?")) {
    const result = await deleteUser(id);
  }
  if (result) {
    await renderUsers();
  }
}

//gverdi rom CaitvirTeba daarenderos userebi
document.addEventListener("DOMContentLoaded", () => {
  renderUsers();
});
//ივენთის დელეგირება მსჰობლიდან ვწვდებით შვილს
document.querySelector("#usersList").addEventListener("click", (e) => {
  const target = e.target;

  // handldeletBTN klikze
  if (target.classList.contains("btn-edit")) {
    const userId = target.getAttribute("data-user-id");
    handleEditUser(userId);
  }
  //handle edit btn click
  if (target.classList.contains("btn-delete")) {
    const userId = target.getAttribute("data-user-id");
    console.log(userId);
    handleDeleteUser(userId);
  }
});

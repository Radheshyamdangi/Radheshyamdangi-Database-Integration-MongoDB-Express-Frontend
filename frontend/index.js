const apiUrl = "http://localhost:5000/api/users";
let editId = null;

// 👇 Fetch input references (IMPORTANT FIX)
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");

// Load users
async function loadUsers() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  const list = document.getElementById("userList");
  list.innerHTML = "";

  data.forEach(user => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${user.name} (${user.email}, ${user.age})
      <span>
        <button onclick="editUser('${user._id}')">Edit</button>
        <button onclick="deleteUser('${user._id}')">Delete</button>
      </span>
    `;
    list.appendChild(li);
  });
}

// Add or update user
document.getElementById("userForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  // 👇 FIXED DATA OBJECT
  const user = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    age: Number(ageInput.value)
  };

  // Empty validation
  if (!user.name || !user.email || !user.age) {
    alert("All fields are required!");
    return;
  }

  if (editId) {
    // Update user
    await fetch(`${apiUrl}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });
    editId = null;
  } else {
    // Create new user
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });

    // Duplicate email feedback
    if (res.status === 400) {
      const msg = await res.json();
      alert(msg.message); // "Email already exists!"
    }
  }

  document.getElementById("userForm").reset();
  loadUsers();
});

// Delete
async function deleteUser(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  loadUsers();
}

// Edit
async function editUser(id) {
  editId = id;
  const res = await fetch(`${apiUrl}/${id}`);
  const user = await res.json();

  nameInput.value = user.name;
  emailInput.value = user.email;
  ageInput.value = user.age;
}

loadUsers();

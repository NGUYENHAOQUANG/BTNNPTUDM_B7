const apiUrl = "http://localhost:3000/api";

// Tab switching
function openTab(tabName, event) {
  document
    .querySelectorAll(".tab-content")
    .forEach((tab) => tab.classList.remove("active"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document.getElementById(tabName).classList.add("active");
  event.currentTarget.classList.add("active");
}

// Fetch and render Roles
async function loadRoles() {
  try {
    const res = await fetch(`${apiUrl}/roles`);
    const roles = await res.json();
    const tbody = document.querySelector("#roleTable tbody");
    const uRoleSelect = document.getElementById("u_role");

    tbody.innerHTML = "";
    uRoleSelect.innerHTML = '<option value="">-- Select Role --</option>';

    roles.forEach((role) => {
      tbody.innerHTML += `
                <tr>
                    <td>${role.name}</td>
                    <td>${role.description}</td>
                    <td><button class="btn-delete" onclick="deleteRole('${role._id}')">Delete</button></td>
                </tr>
            `;
      uRoleSelect.innerHTML += `<option value="${role._id}">${role.name}</option>`;
    });
  } catch (error) {
    console.error("Error loading roles:", error);
  }
}

// Create Role
document.getElementById("roleForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const role = {
    name: document.getElementById("r_name").value,
    description: document.getElementById("r_description").value,
  };
  try {
    const res = await fetch(`${apiUrl}/roles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(role),
    });

    if (!res.ok) {
      const errData = await res.json();
      alert("Lỗi từ server: " + (errData.error || errData.message));
      return;
    }

    document.getElementById("roleForm").reset();
    loadRoles();
  } catch (error) {
    alert("Error creating role!");
  }
});

// Delete Role (Soft Delete)
async function deleteRole(id) {
  if (confirm("Bạn có chắc chắn muốn xóa role này?")) {
    await fetch(`${apiUrl}/roles/${id}`, { method: "DELETE" });
    loadRoles();
  }
}

// Fetch and render Users
async function loadUsers() {
  try {
    const res = await fetch(`${apiUrl}/users`);
    const users = await res.json();
    const tbody = document.querySelector("#userTable tbody");
    tbody.innerHTML = "";

    users.forEach((user) => {
      tbody.innerHTML += `
                <tr>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.fullName}</td>
                    <td>${user.status ? '<span style="color:green; font-weight:bold;">Active</span>' : '<span style="color:red; font-weight:bold;">Inactive</span>'}</td>
                    <td>${user.role ? user.role.name : "N/A"}</td>
                    <td><button class="btn-delete" onclick="deleteUser('${user._id}')">Delete</button></td>
                </tr>
            `;
    });
  } catch (error) {
    console.error("Error loading users:", error);
  }
}

// Create User
document.getElementById("userForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const roleVal = document.getElementById("u_role").value;
  const user = {
    username: document.getElementById("u_username").value,
    password: document.getElementById("u_password").value,
    email: document.getElementById("u_email").value,
    fullName: document.getElementById("u_fullName").value,
    avatarUrl: document.getElementById("u_avatarUrl").value || undefined,
  };
  if (roleVal) user.role = roleVal;

  try {
    const res = await fetch(`${apiUrl}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      const errData = await res.json();
      alert("Lỗi từ server: " + (errData.error || errData.message));
      return;
    }

    document.getElementById("userForm").reset();
    loadUsers();
  } catch (error) {
    alert("Error creating user!");
  }
});

// Delete User (Soft Delete)
async function deleteUser(id) {
  if (confirm("Bạn có chắc chắn muốn xóa user này?")) {
    await fetch(`${apiUrl}/users/${id}`, { method: "DELETE" });
    loadUsers();
  }
}

// Enable/Disable Actions
async function changeStatus(endpoint) {
  const data = {
    email: document.getElementById("a_email").value,
    username: document.getElementById("a_username").value,
  };
  if (!data.email || !data.username) {
    alert("Vui lòng nhập Email và Username");
    return;
  }

  try {
    const res = await fetch(`http://localhost:3000${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    const resultDiv = document.getElementById("actionResult");
    resultDiv.innerText = result.message || JSON.stringify(result);

    if (res.ok) {
      resultDiv.style.backgroundColor = "#d4edda";
      resultDiv.style.color = "#155724";
    } else {
      resultDiv.style.backgroundColor = "#f8d7da";
      resultDiv.style.color = "#721c24";
    }

    loadUsers();
  } catch (error) {
    alert("Error mapping action!");
  }
}

// Init
loadRoles();
loadUsers();

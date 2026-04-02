const API_URL = "http://localhost:5000";

let token = localStorage.getItem("token");
let userRole = localStorage.getItem("role");

// Auto login if token exists
if (token) {
    document.getElementById("dashboard").style.display = "block";
    fetchUsers();
}

// 🔐 LOGIN
async function login() {
    try {
        const res = await axios.post(`${API_URL}/auth/login`, {
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        });

        token = res.data.token;

        // Decode token (to get role)
        const payload = JSON.parse(atob(token.split('.')[1]));
        userRole = payload.role;

        localStorage.setItem("token", token);
        localStorage.setItem("role", userRole);

        document.getElementById("dashboard").style.display = "block";

        fetchUsers();

    } catch (err) {
        alert("Login failed");
    }
}

// 🚪 LOGOUT
function logout() {
    localStorage.clear();
    location.reload();
}

// 📥 FETCH USERS (Fetch API)
async function fetchUsers() {
    const res = await fetch(`${API_URL}/users`, {
        headers: {
            Authorization: token
        }
    });

    const data = await res.json();

    let output = "";

    data.forEach(user => {
        output += `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
                ${
                    userRole === "admin"
                    ? `
                    <button onclick="editUser('${user._id}', '${user.name}', '${user.email}')">Edit</button>
                    <button onclick="deleteUser('${user._id}')">Delete</button>
                    `
                    : "No Access"
                }
            </td>
        </tr>`;
    });

    document.getElementById("userTable").innerHTML = output;

    // Hide action column for non-admin
    if (userRole !== "admin") {
        document.getElementById("actionHeader").style.display = "none";
    }
}

// ➕ ADD USER (Axios)
async function addUser() {
    if (userRole !== "admin") {
        return alert("Only admin can add users");
    }

    await axios.post(`${API_URL}/users`, {
        name: document.getElementById("name").value,
        email: document.getElementById("newEmail").value
    }, {
        headers: {
            Authorization: token
        }
    });

    fetchUsers();
}

// ❌ DELETE USER
async function deleteUser(id) {
    await axios.delete(`${API_URL}/users/${id}`, {
        headers: {
            Authorization: token
        }
    });

    fetchUsers();
}

// ✏️ EDIT USER
async function editUser(id, oldName, oldEmail) {
    const name = prompt("Enter new name:", oldName);
    const email = prompt("Enter new email:", oldEmail);

    if (!name || !email) return;

    await axios.put(`${API_URL}/users/${id}`, {
        name,
        email
    }, {
        headers: {
            Authorization: token
        }
    });

    fetchUsers();
}
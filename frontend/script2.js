const API_URL = "https://tbx8pd5eji.execute-api.us-east-1.amazonaws.com/prod/contacts";

let editId = null;

// LOAD CONTACTS
async function loadContacts() {
  try {
    // 🔥 prevent caching
    const res = await fetch(API_URL + "?t=" + new Date().getTime());
    const result = await res.json();

    const data = typeof result.body === "string"
      ? JSON.parse(result.body)
      : result;

    const list = document.getElementById("contactList");
    list.innerHTML = "";

    data.forEach(contact => {
      list.innerHTML += `
        <tr>
          <td>${contact.name}</td>
          <td>${contact.email}</td>
          <td>${contact.phone}</td>
          <td>
            <button class="edit" onclick="startEdit('${contact.id}', '${contact.name}', '${contact.email}', '${contact.phone}')">Edit</button>
            <button class="delete" onclick="deleteContact('${contact.id}')">Delete</button>
          </td>
        </tr>
      `;
    });

  } catch (err) {
    console.error("Error loading contacts:", err);
  }
}

// ADD / UPDATE
async function handleSubmit() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (!name || !email || !phone) {
    alert("Fill all fields");
    return;
  }

  try {
    let response;

    if (editId) {
      // UPDATE
      response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone })
      });

      editId = null;
      document.getElementById("submitBtn").innerText = "+ Add Contact";

    } else {
      // ADD
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone })
      });
    }

    // 🔥 SAFE RESPONSE HANDLING
    console.log("STATUS:", response.status);

    let resData = null;
    try {
      resData = await response.json();
    } catch (e) {
      console.log("No JSON response (this is OK)");
    }

    console.log("RESPONSE:", resData);

    if (response.status !== 200) {
      alert("Something went wrong!");
      return;
    }

    clearForm();

    // 🔥 reload data after small delay
    setTimeout(() => {
      loadContacts();
    }, 1000);

  } catch (err) {
    console.error("Error saving contact:", err);
  }
}

// EDIT
function startEdit(id, name, email, phone) {
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("phone").value = phone;

  editId = id;
  document.getElementById("submitBtn").innerText = "Update Contact";
}

// DELETE
async function deleteContact(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    loadContacts();
  } catch (err) {
    console.error("Error deleting contact:", err);
  }
}

// CLEAR FORM
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
}

// INITIAL LOAD
loadContacts();
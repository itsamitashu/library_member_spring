const baseUrl = "http://localhost:8080/members";

// Load members on page load
window.onload = loadMembers;

function loadMembers() {
    fetch(baseUrl + "/all")
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("memberTable");
            table.innerHTML = "";

            data.forEach(member => {
                table.innerHTML += `
                    <tr>
                        <td>${member.memberId}</td>
                        <td>${member.name}</td>
                        <td>${member.email}</td>
                        <td>${member.phone}</td>
                        <td>
                            <button onclick="editMember(${member.memberId}, '${member.name}', '${member.email}', '${member.phone}')">Edit</button>
                            <button class="delete" onclick="deleteMember(${member.memberId})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// CREATE
function addMember() {
    let member = {
        memberId: document.getElementById("memberId").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    fetch(baseUrl + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(member)
    })
    .then(() => {
        clearForm();
        loadMembers();
    });
}

// UPDATE (uses same save API)
function updateMember() {
    addMember(); // save() works for update also
}

// DELETE
function deleteMember(id) {
    fetch(baseUrl + "/delete/" + id, {
        method: "DELETE"
    })
    .then(() => loadMembers());
}

// EDIT (fill form)
function editMember(id, name, email, phone) {
    document.getElementById("memberId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("phone").value = phone;
}

function clearForm() {
    document.getElementById("memberId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

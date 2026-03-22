const API = "http://localhost:5000";

// ADD PROJECT
document.getElementById("projectForm").addEventListener("submit", async e => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title.value);
    formData.append("description", description.value);
    formData.append("file", file.files[0]);

    await fetch(`${API}/addProject`, {
        method: "POST",
        body: formData
    });

    loadProjects();
});

// LOAD PROJECTS
async function loadProjects() {
    const res = await fetch(`${API}/projects`);
    const data = await res.json();

    projects.innerHTML = "";

    data.forEach(p => {
        projects.innerHTML += `
        <div class="card">
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <a href="${API}/uploads/${p.file}" target="_blank">View</a>
            <br><br>
            <button onclick="edit('${p._id}', '${p.title}', '${p.description}')">Edit</button>
            <button onclick="del('${p._id}')">Delete</button>
        </div>
        `;
    });
}

// DELETE
async function del(id) {
    await fetch(`${API}/deleteProject/${id}`, { method: "DELETE" });
    loadProjects();
}

// EDIT
function edit(id, t, d) {
    const title = prompt("Title", t);
    const description = prompt("Description", d);

    fetch(`${API}/updateProject/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
    }).then(loadProjects);
}

loadProjects();
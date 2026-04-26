//first checks if the admin is logged in, if no token found redirects page immediately
if (!localStorage.getItem("adminToken")) {
    window.location.href = "/admin-login.html";
}
async function loadSongs() {
    const res = await fetch("/api/songs");
    const songs = await res.json();
    const container = document.getElementById("songs-container");
    container.innerHTML = "";
    // sort songs from mst liked to list liked
    songs.sort((a, b) => b.likes - a.likes);
    songs.forEach(song => {
        const card = document.createElement("div");
        card.classList.add("song-card");

        card.innerHTML = `
        <img src="${song.cover}" class="cover" />
        <h3>${song.title}</h3>
        <p class="likes">${song.likes} Likes</p>
        <p class="plays">${song.plays} Plays</p>
        <button class="delete-btn" data-id="${song._id}">Delete</button>
        `;
        container.appendChild(card);
        //delete function to the button
        card.querySelector(".delete-btn").addEventListener("click", async() => {
            const confirmed = confirm("Are you sure you want to delete song?")
            if (!confirmed) return;
            await fetch(`/api/songs/${song._id}`, {method: "DELETE"});
            // reloads songs after deleting
            loadSongs();
        })
    })
}
function logout() {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login.html";
}
loadSongs()

//shows messages in the admin pannel
function openMessages() {
    document.getElementById("messages-modal").style.display = "flex";
    loadMessages()
}
function closeMessages() {
    document.getElementById("messages-modal").style.display = "none";
}
async function loadMessages() {
    const res = await fetch("/api/message");
    const messages = await res.json();
    const container = document.getElementById("messages-container");
    if (messages.length == 0) {
        container.innerHTML = "<p class = 'no-message'>No Messages yet.</p>";
        return;
    }
    container.innerHTML = messages.map(msg => `
        <div class="message-card">
        <div class="message-header">
            <span class="msg-name">${msg.name}</span>
            <span class="msg-email">${msg.email}</span>
            <span class="msg-date">${new Date(msg.createdAt).toLocaleDateString()}</span>
        </div>
        <p class="msg-body">${msg.message}</p>
        </div>
        `).join('');
}


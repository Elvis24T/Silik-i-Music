async function loadSongs() {
    try{
        const res = await
        fetch("http://localhost:5000/api/songs");
    
    const songs = await res.json();
    const container = document.getElementById("songs");
    container.innerHTML = ""

    songs.forEach(song => {
        const card = document.createElement("div");
        card.classList.add("song-card");

        card.innerHTML = `
        <img src="${song.cover}" class="cover" />
        <h3>${song.title}</h3>
        <audio controls id="audio-${song._id}">
            <source src="${song.audio}" type="audio/mpeg"></source>
        </audio>
        <a href="${song.audio}" download=${song.title.replace(/ /g, '_').trim()}.mp3>Download</a>
        <button class="like-btn" data-id="${song._id}">Like</button>
        `;
        container.appendChild(card);
        // finds like button
        const likeBtn = card.querySelector(".like-btn");
        // track plays
        const audioEl = card.querySelector(`#audio-${song._id}`);
        audioEl.addEventListener("play", async() => {
            // only count once pay device
            if (!localStorage.getItem(`played_${song._id}`)) {
                await fetch(`/api/songs/${song._id}/play`, { method: "PUT"});
                localStorage.setItem(`played_${song._id}`, true);
            }
        }); 
        //checks if the song is already liked
        if (localStorage.getItem(`liked_${song._id}`)) {
            likeBtn.disabled = true;
            likeBtn.classList.add("liked")
            likeBtn.textContent = "Liked"
        }
        likeBtn.addEventListener("click", async() => {
            //send like to the server
            await fetch(`/api/songs/${song._id}/like`, {method:"PUT"});
            //saves in localStorage so it can't be likes again
            localStorage.setItem(`liked_${song._id}`, true);
            likeBtn.disabled = true;
            likeBtn.classList.add("liked")
            likeBtn.textContent = "Liked";
        });
    });

    } catch (err) {
        console.log("Error loading songs:", err);
    
    }
    console.log("Songs:", songs);
}
    loadSongs();

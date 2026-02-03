const songs = [
  {
    name: "Sugar",
    artist: "Maroon 5",
    genre: "hiphop",
    image: "images/shape of you.jpg",
    source: "songs/techno-hill-zone-act-1-srb2-288876.mp3"
  },
  {
    name: "Locked Away",
    artist: "R. City",
    genre: "pop",
    image: "images/Ed_Sheeran_Perfect_Single_cover.jpg",
    source: "songs/love-you-the-love-youproduce-by-gregory-minaya-270423 (1).mp3"
  },
  {
    name: "Believer",
    artist: "Imagine Dragons",
    genre: "rock",
    image: "images/belivever.jpg",
    source: "songs/lacore-diamond-for-you-110783.mp3"
  },
  {
    name: "Masterblast",
    artist: "Anirudh Ravichander",
    genre: "hiphop",
    image: "images/master.jfif",
    spotifyUrl: "https://open.spotify.com/track/2cVJDlu9jmkPUeuJxA6v8i"
  }
];

let currentIndex = 0;
let playlists = [];
let selectedPlaylist = null;

const audio = document.getElementById("audio");
const songName = document.getElementById("songName");
const artistName = document.getElementById("artistName");
const songImage = document.getElementById("songImage");
const allSongs = document.getElementById("allSongs");
const playlistDiv = document.getElementById("playlists");
const playlistSongs = document.getElementById("playlistSongs");

/* Render all songs */
function showSongs(list = songs) {
  allSongs.innerHTML = "";
  list.forEach((song, index) => {
    const li = document.createElement("li");
    
    if (song.spotifyUrl) {
      li.innerHTML = `<span>${song.name} - ${song.artist} (Spotify)</span>`;
    } else {
      li.textContent = `${song.name} - ${song.artist}`;
    }

    li.onclick = () => {
      if (song.spotifyUrl) {
        showSpotifyEmbed(song.spotifyUrl);
        window.open(song.spotifyUrl, "_blank");
      } else {
        loadSong(index);
      }
    };

    allSongs.appendChild(li);
  });
}

/* Load local song */
function loadSong(index) {
  const song = songs[index];
  currentIndex = index;
  songName.textContent = song.name;
  artistName.textContent = song.artist;
  songImage.src = song.image;
  audio.src = song.source;
  document.getElementById("spotifyEmbed").innerHTML = ""; // clear Spotify
  audio.load();
  audio.play();
}

/* Spotify embed */
function showSpotifyEmbed(url) {
  const id = url.split("/track/")[1].split("?")[0];
  document.getElementById("spotifyEmbed").innerHTML = `
    <iframe style="border-radius:12px"
      src="https://open.spotify.com/embed/track/${id}"
      width="100%" height="80"
      frameborder="0"
      allow="autoplay; encrypted-media">
    </iframe>`;
}

/* Play / pause local */
function playPause() {
  if (audio.src && !audio.paused) audio.pause();
  else if (audio.src) audio.play();
}

/* Next / prev local songs only */
function nextSong() {
  do {
    currentIndex = (currentIndex + 1) % songs.length;
  } while (songs[currentIndex].spotifyUrl);
  loadSong(currentIndex);
}

function prevSong() {
  do {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  } while (songs[currentIndex].spotifyUrl);
  loadSong(currentIndex);
}

/* Filter by genre */
function filterSongs(genre) {
  genre === "all"
    ? showSongs(songs)
    : showSongs(songs.filter(s => s.genre === genre));
}

/* Search */
function searchSong(text) {
  const result = songs.filter(s =>
    s.name.toLowerCase().includes(text.toLowerCase())
  );
  showSongs(result);
}

/* Playlist create */
function createPlaylist() {
  const input = document.getElementById("playlistInput").value;
  if (!input) return alert("Enter playlist name");

  playlists.push({ name: input, songs: [] });
  document.getElementById("playlistInput").value = "";
  displayPlaylists();
}

/* Display playlists */
function displayPlaylists() {
  playlistDiv.innerHTML = "";
  playlists.forEach((pl, index) => {
    const btn = document.createElement("button");
    btn.textContent = pl.name;
    btn.onclick = () => {
      selectedPlaylist = index;
      showPlaylistSongs();
    };
    playlistDiv.appendChild(btn);
  });
}

/* Add current song */
function addToPlaylist() {
  if (selectedPlaylist === null) return alert("Select playlist first");
  const song = songs[currentIndex];
  playlists[selectedPlaylist].songs.push(song);
  showPlaylistSongs();
}

/* Show playlist songs */
function showPlaylistSongs() {
  playlistSongs.innerHTML = "";
  playlists[selectedPlaylist].songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${song.name}</span>`;

    const del = document.createElement("button");
    del.textContent = "Remove";
    del.onclick = (e) => {
      e.stopPropagation();
      playlists[selectedPlaylist].songs.splice(i, 1);
      showPlaylistSongs();
    };

    li.appendChild(del);
    playlistSongs.appendChild(li);
  });
}

/* Theme toggle */
function toggleTheme() {
  document.body.classList.toggle("dark");
}

/* Auto next local */
audio.addEventListener("ended", nextSong);

/* Init */
showSongs();

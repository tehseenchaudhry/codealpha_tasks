//  MUSIC DATA 
const playlist = [ 
    {
        id: 1,
        title: "Midnight Dreams",
        artist: "Sarah Mitchell",
        duration: "0:45",
        durationSeconds: 225,
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Electric Feel",
        artist: "Urban Wave",
        duration: "0:12",
        durationSeconds: 252,
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Ocean Breeze",
        artist: "Luna Ray",
        duration: "1:28",
        durationSeconds: 208,
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Neon Lights",
        artist: "The Midnight Runners",
        duration: "1:03",
        durationSeconds: 303,
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Golden Hour",
        artist: "Emma Rose",
        duration: "0:55",
        durationSeconds: 235,
        cover: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        title: "Mountain High",
        artist: "The Wild Ones",
        duration: "0:30",
        durationSeconds: 270,
        cover: "https://images.unsplash.com/photo-1446057032654-9d8885db76c6?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        title: "City Lights",
        artist: "Neon Pulse",
        duration: "1:18",
        durationSeconds: 198,
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        title: "Starlight",
        artist: "Cosmic Dreams",
        duration: "0:45",
        durationSeconds: 285,
        cover: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&h=300&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
];

//  VARIABLES 
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let audio = new Audio();

// DOM Elements
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const albumArt = document.getElementById("albumArt");
const progressFill = document.getElementById("progressFill");
const progressSlider = document.getElementById("progressSlider");
const currentTimeSpan = document.getElementById("currentTime");
const durationSpan = document.getElementById("duration");
const volumeSlider = document.getElementById("volumeSlider");
const volumeFill = document.getElementById("volumeFill");
const playlistContainer = document.getElementById("playlist");
const playlistCount = document.getElementById("playlistCount");

// ERROR HANDLING 
audio.addEventListener("error", (e) => {
    console.error("Audio loading error:", e);
    nextSong();
});

// FORMAT TIME 
function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// LOAD SONG 
function loadSong(index) {
    const song = playlist[index];
    if (!song) return;
    
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumArt.src = song.cover;
    durationSpan.textContent = song.duration;
    
    audio.src = song.src;
    audio.load();
    
    progressFill.style.width = "0%";
    progressSlider.value = 0;
    currentTimeSpan.textContent = "0:00";
    
    document.querySelectorAll(".playlist-item").forEach((item, i) => {
        if (i === index) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
}

// PLAY/PAUSE 
function playSong() {
    audio.play().then(() => {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }).catch(error => {
        console.error("Play error:", error);
        isPlaying = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
    });
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
}

function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// NEXT/PREVIOUS 
function nextSong() {
    if (isShuffle) {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * playlist.length);
        } while (newIndex === currentSongIndex && playlist.length > 1);
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % playlist.length;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

function prevSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
    } else {
        currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
        loadSong(currentSongIndex);
        if (isPlaying) {
            playSong();
        }
    }
}

// SHUFFLE & REPEAT 
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
}

//  PROGRESS UPDATE 
function updateProgress() {
    if (audio.duration && !isNaN(audio.duration) && audio.duration !== Infinity) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${progress}%`;
        progressSlider.value = progress;
        currentTimeSpan.textContent = formatTime(audio.currentTime);
    }
}

function setProgress(e) {
    const percent = parseFloat(e.target.value);
    if (audio.duration && !isNaN(audio.duration)) {
        audio.currentTime = (percent / 100) * audio.duration;
        progressFill.style.width = `${percent}%`;
    }
}

// VOLUME CONTROL WITH FILL 
function setVolume() {
    const volumeValue = volumeSlider.value;
    audio.volume = volumeValue / 100;
    if (volumeFill) {
        volumeFill.style.width = `${volumeValue}%`;
    }
}

//  AUTO NEXT ON END 
function onSongEnd() {
    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
}

// CREATE PLAYLIST UI 
function createPlaylist() {
    playlistContainer.innerHTML = "";
    playlist.forEach((song, index) => {
        const playlistItem = document.createElement("div");
        playlistItem.className = "playlist-item";
        if (index === currentSongIndex) playlistItem.classList.add("active");
        
        playlistItem.innerHTML = `
            <img class="playlist-item-img" src="${song.cover}" alt="${song.title}">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
        `;
        
        playlistItem.addEventListener("click", () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playSong();
        });
        
        playlistContainer.appendChild(playlistItem);
    });
    playlistCount.textContent = `${playlist.length} songs`;
}

//  KEYBOARD SHORTCUTS 
document.addEventListener("keydown", (e) => {
    switch(e.key) {
        case " ":
        case "Space":
            e.preventDefault();
            togglePlay();
            break;
        case "ArrowLeft":
            prevSong();
            break;
        case "ArrowRight":
            nextSong();
            break;
        case "ArrowUp":
            volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 5);
            setVolume();
            break;
        case "ArrowDown":
            volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 5);
            setVolume();
            break;
    }
});

//INITIALIZE 
function init() {
    createPlaylist();
    loadSong(0);
    
    playBtn.addEventListener("click", togglePlay);
    prevBtn.addEventListener("click", prevSong);
    nextBtn.addEventListener("click", nextSong);
    shuffleBtn.addEventListener("click", toggleShuffle);
    repeatBtn.addEventListener("click", toggleRepeat);
    progressSlider.addEventListener("input", setProgress);
    volumeSlider.addEventListener("input", setVolume);
    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", onSongEnd);
    
    audio.volume = 0.7;
    volumeSlider.value = 70;
    if (volumeFill) {
        volumeFill.style.width = "70%";
    }
}

init();
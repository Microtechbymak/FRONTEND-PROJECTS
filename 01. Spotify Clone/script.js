// Array tracking 10 distinct cloud audio streams mapped cleanly to placeholder covers
let songIndex = 0;
let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", coverPath: "https://picsum.photos/id/10/200/200"},
    {songName: "Cielo - Huma-Huma", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", coverPath: "https://picsum.photos/id/20/200/200"},
    {songName: "DEAF KEV - Invincible [NCS Release]", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", coverPath: "https://picsum.photos/id/30/200/200"},
    {songName: "Different Heaven - My Heart [NCS]", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", coverPath: "https://picsum.photos/id/40/200/200"},
    {songName: "Janji - Heroes Tonight", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", coverPath: "https://picsum.photos/id/50/200/200"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", coverPath: "https://picsum.photos/id/60/200/200"},
    {songName: "Sakhiyaan - Music Core", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", coverPath: "https://picsum.photos/id/70/200/200"},
    {songName: "Bhula Dena - Nostalgia Mix", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", coverPath: "https://picsum.photos/id/80/200/200"},
    {songName: "Tumhari Kasam - Special", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", coverPath: "https://picsum.photos/id/90/200/200"},
    {songName: "Na Jaana - NCS Electronic", filePath: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", coverPath: "https://picsum.photos/id/100/200/200"}
];

let audioElement = new Audio(songs[0].filePath);
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

// Populate UI properties smoothly via songs configuration maps
songItems.forEach((element, i)=>{ 
    if(songs[i]) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
    }
});

// Helper: Clear out active playback graphics across all rows
const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

// Helper: Keep row items in check when toggling central panels
const syncRowPlayIcon = (isPlaying) => {
    makeAllPlays();
    let currentTrackIcon = document.getElementById(songIndex.toString());
    if (currentTrackIcon) {
        if (isPlaying) {
            currentTrackIcon.classList.remove('fa-play-circle');
            currentTrackIcon.classList.add('fa-pause-circle');
        } else {
            currentTrackIcon.classList.remove('fa-pause-circle');
            currentTrackIcon.classList.add('fa-play-circle');
        }
    }
};

// Central Panel Action Handler
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
        masterSongName.innerText = songs[songIndex].songName;
        syncRowPlayIcon(true);
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
        syncRowPlayIcon(false);
    }
});

// Update the tracking seekbar values
audioElement.addEventListener('timeupdate', ()=>{ 
    if(audioElement.duration) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100); 
        myProgressBar.value = progress;
    }
});

// Enable dynamic dragging tracking updates
myProgressBar.addEventListener('input', () => { 
    if(audioElement.duration) {
        audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
    }
});

// Track Row-level action buttons mapping execution loops
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        let clickedIndex = parseInt(e.target.id);
        
        if(songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            masterPlay.classList.remove('fa-pause-circle');
            masterPlay.classList.add('fa-play-circle');
            gif.style.opacity = 0;
            syncRowPlayIcon(false);
        } else {
            songIndex = clickedIndex;
            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
            syncRowPlayIcon(true);
        }
    });
});

// Next Track Trigger mapping 
document.getElementById('next').addEventListener('click', ()=>{
    songIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
    syncRowPlayIcon(true);
});

// Previous Track Trigger mapping
document.getElementById('previous').addEventListener('click', ()=>{
    songIndex = (songIndex <= 0) ? songs.length - 1 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
    syncRowPlayIcon(true);
});

// Continual loop automation listener tracking track completions 
audioElement.addEventListener('ended', () => {
    document.getElementById('next').click();
});
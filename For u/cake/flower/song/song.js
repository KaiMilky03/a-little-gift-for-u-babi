const video = document.getElementById("video");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const fullscreen = document.getElementById("fullscreen");

// Play / Pause
playPause.addEventListener("click", () => {
    if(video.paused){
        video.play();
        playPause.textContent = "❚❚";
    } else {
        video.pause();
        playPause.textContent = "▶";
    }
});

// Update Progress Bar
video.addEventListener("timeupdate", () => {
    progress.value = (video.currentTime / video.duration) * 100;
});

// Seek Video
progress.addEventListener("input", () => {
    video.currentTime = (progress.value / 100) * video.duration;
});

// Volume Control
volume.addEventListener("input", () => {
    video.volume = volume.value;
});

// Fullscreen
fullscreen.addEventListener("click", () => {
    if(video.requestFullscreen){
        video.requestFullscreen();
    }
});

// Return Button Function
function goDashboard(){
    // Replace with your dashboard URL
    window.location.href = "dashboard.html";
}

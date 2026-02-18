let audioContext;
let analyser;
let microphone;
let dataArray;

async function startMic() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        audioContext = new AudioContext();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        analyser.fftSize = 256;
        dataArray = new Uint8Array(analyser.frequencyBinCount);

        detectBlow();

    } catch (err) {
        alert("Microphone access denied!");
    }
}

function detectBlow() {

    analyser.getByteFrequencyData(dataArray);

    let volume = dataArray.reduce((a,b) => a + b) / dataArray.length;

    if(volume > 60){
        blowCandles();
        return;
    }

    requestAnimationFrame(detectBlow);
}
function blowCandles(){

    document.querySelectorAll(".flame").forEach(f => {
        f.classList.add("off");
    });

    // Play music
    document.getElementById("birthdaySong").play();

    // Show birthday text
    document.getElementById("birthdayText").classList.add("show");

    // Start confetti
    startConfetti();
}
// Force music to play after page loads
window.addEventListener("load", () => {
    const music = document.getElementById("birthdaySong");

    music.play().catch(() => {
        // If browser blocks autoplay, play after first click
        document.body.addEventListener("click", () => {
            music.play();
        }, { once: true });
    });
});
function goDashboard(){
    window.location.href = "dashboard.html";
}

const video = document.querySelector(".video");
const playButton = document.getElementById("play");
const volSlider = document.getElementById("slider");
const playPauseImg = document.querySelector(".play-icon");

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video.src = "images/i-wont-cry-tinyhabits.mp4";
    video.load();
	video.autoplay = false;
	video.loop = false;
    video.muted = true;
    volSlider.value = 0;
    muteImg.src="images/volume-xmark.svg";
});

video.addEventListener("ended", function endOfVid(){
    console.log("Video Ended");
    playPauseImg.src="images/circle-play.svg";
})

playButton.addEventListener("click", function playVideo(){
    if (video.paused === true) {
        console.log("Play Video");
        playPauseImg.src="images/circle-pause.svg";

        video.play().catch((error) => {
            alert("Playback failed:" + error.name + error.message);
        })
    }
    else {
        console.log("Pause Video");
        playPauseImg.src="images/circle-play.svg";
	    video.pause();
    }
	
})

volSlider.addEventListener("input", function changeVolume(){
	video.volume = volSlider.value / 100;
    if (video.volume === 0) {
        video.muted = true;
        muteImg.src="images/volume-xmark.svg";
    }
    else {
        video.muted = false;
        muteImg.src="images/volume-full.svg";
    }
})


const skipButton = document.getElementById("skip-ahead");
const rewButton = document.getElementById("rewind");

skipButton.addEventListener("click", function skipAhead(){
	let currSpot = video.currentTime;
	let newSpot = currSpot + 10;
	if (newSpot > video.duration) {
		video.currentTime = 0;
	}
	else {
		video.currentTime = newSpot;
	}
	console.log(video.currentTime);
})

rewButton.addEventListener("click", function rewindVid(){
    let currSpot = video.currentTime;
    let newSpot = currSpot - 10;
    if (newSpot < 0) {
        video.currentTime = 0;
    }
    else {
        video.currentTime = newSpot;
    }
    console.log(video.currentTime);
})

const muteButton = document.getElementById("mute");
const muteImg = document.querySelector(".mute-icon");

muteButton.addEventListener("click", function muteUnmute(){
	if (video.muted === false) {
        console.log("muting video");
		video.muted = true;
        muteImg.src="images/volume-xmark.svg";
	}
	else {
        console.log("unmuting video");
		video.muted = false;
        muteImg.src="images/volume-full.svg";
        volSlider.value = video.volume * 100;
        if (video.volume === 0) {
            video.volume = 0.1;
            volSlider.value = 10;
        }
	}
})
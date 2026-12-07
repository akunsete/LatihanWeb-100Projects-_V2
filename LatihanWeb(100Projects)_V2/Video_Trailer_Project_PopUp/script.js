document.getElementById("watchBtn").addEventListener("click", function() {
    const hsrVideo = document.getElementById("hsrCollab");
    const videoContainer = document.getElementById("VideoContainer");
    hsrVideo.play()
    videoContainer.style.visibility = "visible"
});

document.getElementById("closeBtnIcon").addEventListener("click",function() {
    const hsrVideo = document.getElementById("hsrCollab");
    const videoContainer = document.getElementById("VideoContainer");
    hsrVideo.pause();
    hsrVideo.currentTime = 0;
    videoContainer.style.visibility = "hidden";        
});
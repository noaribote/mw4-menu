export function changeSound(audio = "mw4", volume = 1.0) {
    const audioID = document.getElementById("soundtrack");
    audioID.pause();
    audioID.currentTime = 0.0;
    audioID.volume = volume;
    audioID.src = "../assets/audios/" + audio + ".opus";
    audioID.load();
    audioID.play();
}
export function changeBackground(image, menu) {
    document.getElementById("mainMenuMW4").style.display = "none";
    document.getElementById("background-type-video").style.display = "none";
    const background = document.getElementById("background-type-image");
    background.src = "../assets/images/backgrounds/" + image + ".webp";
    background.style.display = "block";
    document.getElementById(menu).style.display = "block";
}
export function rebootBackground(actual) {
    document.getElementById(actual).style.display = "none";
    document.getElementById("background-type-image").style.display = "none";
    document.getElementById("background-type-video").style.display = "block";
    document.getElementById("mainMenuMW4").style.display = "block";
}
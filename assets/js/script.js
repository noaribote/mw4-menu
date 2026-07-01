import { changeSound, changeBackground, rebootBackground } from "./functions.js";
window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("soundtrack").play();
    document.getElementById("play").addEventListener("click", () => {
        const pop = document.getElementById("charg-main");
        pop.style.animation = "unload 0.2s forwards";
        setTimeout(() => {
            document.getElementById("chargement").style.display = "none";
            pop.style.display = "none";
            pop.style.animation = "load 0.2s forwards";
        }, 200);
    });
    document.getElementById("campagne").addEventListener("click", () => {
        changeSound("mw"); changeBackground("sp", "campagneMenu"); });
    document.getElementById("warzone").addEventListener("click", () => {
        changeSound("aw"); changeBackground("wz", "warzoneMenu"); });
    document.getElementById("dmz").addEventListener("click", () => {
        changeSound("mw2007"); changeBackground("dmz", "dmzMenu"); });
    document.getElementById("coop").addEventListener("click", () => {
        changeSound("mw2"); changeBackground("ops", "coopMenu"); });
    document.getElementById("multiplayer").addEventListener("click", () => {
        changeSound("mw3", 0.4); changeBackground("mp", "multiMenu"); });
    document.querySelectorAll(".quitterOption").forEach(e => {
        e.addEventListener("click", () => {
            rebootBackground(e.dataset.page);
        });
    });
    document.getElementById("toCloseContainer").addEventListener("click", () => {
        const doc = document.getElementById("containerOF");
        doc.style.animation = "disappearContainer 0.2s forwards";
        setTimeout(() => {
            document.getElementById("container").style.display = "none";
            doc.style.animation = "appearContainer 0.2s forwards";
        }, 200);
    });
    const campPOP = document.getElementById("playCampaignPOP");
    const vidPOP = document.getElementById("videoCampaign");
    campPOP.addEventListener("click", () => {
        changeSound("mw");
        vidPOP.pause();
        vidPOP.muted = true;
        campPOP.style.display = "none";
    });
    document.getElementById("playCampaign").addEventListener("click", () => {
        document.getElementById("soundtrack").pause();
        campPOP.style.display = "block";
        vidPOP.currentTime = 2.2;
        vidPOP.muted = false;
        vidPOP.controls = false;
        vidPOP.loop = true;
        vidPOP.play();
    });
});
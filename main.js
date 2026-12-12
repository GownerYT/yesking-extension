function yesKingButton(asset, string, idButton) {
    const button = document.createElement("img");
    const div = document.createElement("div");
    const paragraph = document.createElement("p");

    button.src = asset;
    button.id = idButton;

    div.id = "button-div";

    paragraph.innerText = string;

    div.append(button, paragraph);

    return div;
}

function playAudio (audioString) {
    let audio = new Audio(audioString);

    audio.play();
    console.log("audio is being played...");
}

function main() {
    const root = document.getElementById("app");
    const buttonMess = yesKingButton("./assets/icon.png", "Who made that mess?", "mess-button");
    const buttonLion = yesKingButton("./assets/lionpizzachicken.jpg", "🦁🍕🐔", "lion-button");
    const buttonBreak = yesKingButton("./assets/whomadethatmess.jpg", "Break", "break-button");

    buttonMess.onclick = () => {playAudio("./assets/who_made_that_mess_you_did_king_Sound_effect.mp3")};
    buttonLion.onclick = () => {playAudio("./assets/Lion_pizza_chicken_sound_effect.mp3")};
    buttonBreak.onclick = () => {playAudio("./assets/I_NEED_A_BREAK_AUDIO.mp3")};


    root.append(buttonMess, buttonLion, buttonBreak);
}

main();
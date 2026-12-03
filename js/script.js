
// PET STATS
let hunger = 50;
let happiness = 50;
let peopleEaten = 0;
let thingsBurned = 0;
let sufferingBasked = 0;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");
const peopleEatenDisplay = document.getElementById("peopleEaten");
const thingsBurnedDisplay = document.getElementById("thingsBurned");
const sufferingBaskedDisplay = document.getElementById("sufferingBasked");


// UPDATE THE GAME DISPLAY
function updatePet() {

    // Check if the hunger between 0 and 100
    if (hunger < 0) {
        hunger = 0;
    } else if (hunger > 100) {
        hunger = 100;
    }

    // Check if the happiness between 0 and 100
    if (happiness < 0) {
        happiness = 0;
    } else if (happiness > 100) {
        happiness = 100;
    }

    if (hunger === 0 && happiness === 0) {
        petFace.textContent = "(x_x)";
        petMessage.textContent = "Your pet has died of lack of slaughter. Game over.";
        buttons.forEach(button => button.disabled = true);
        clickNewGameButton.disabled = false;
        clickNewGameButton.style.visibility = "visible";
    }

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
    peopleEatenDisplay.textContent = peopleEaten;
    thingsBurnedDisplay.textContent = thingsBurned;
    sufferingBaskedDisplay.textContent = sufferingBasked;
}

// FEED YOUR PET
function feedPet() {

    // Increase hunger by 10

    // Change the pet's face to:
    // (ᵔᴥᵔ) or any other appropriate emoji face

    // Display a feeding message

    // Update the game display
    hunger += 10;
    petFace.textContent = "(VᴥV)";
    petMessage.textContent = "Yum! That soul was delicious!";
    peopleEaten += 1;
    updatePet();
}


// PLAY WITH YOUR PET
function playPet() {

    // Increase hunger by 5

    // Increase happiness by 10

    // Change the pet's face to:
    // (✧ω✧) or any other appropriate emoji face

    // Display a pet message

    // Update the game display
    hunger += 5;
    happiness += 10;
    thingsBurned += 1;
    petFace.textContent = "(✧W✧)";
    petMessage.textContent = "Woo! Another thing destroyed! GIVE ME MORE! MORE! DESTRUCTION! CHAOS! LET EVERYTHING BURN!";
    updatePet();

}

// GIVE YOUR PET LOVE
function lovePet() {

    // Increase happiness by 10

    // Change the pet's face to:
    // (♥ω♥) or any other appropriate emoji face

    // Display a pet message

    // Update the game display
    happiness += 10;
    sufferingBasked += 1;
    petFace.textContent = "(♥ω♥)";
    petMessage.textContent = "I love how you blow stuff up as well!";
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    // Decreases hunger every second

    // Decrease happiness based on hunger

    // Update the display
    hunger -= 1;
    if (hunger < 50) {
        happiness -= 1;
    }
    updatePet();
}, 1000);

function newGame() {
    // Reset stats
    hunger = 50;
    happiness = 50;
    peopleEaten = 0;
    thingsBurned = 0;
    sufferingBasked = 0;
    // Reset the pet's face and message
    petFace.textContent = "(ᵔᴥᵔ)";
    petMessage.textContent = "Hello! Let's blow something up!";
    // Enable all buttons
    buttons.forEach(button => button.disabled = false);
}

// START THE GAME
updatePet();

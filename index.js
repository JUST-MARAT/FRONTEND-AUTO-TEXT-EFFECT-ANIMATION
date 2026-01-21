const containerEl = document.querySelector(".container")


const vilians = ["DIO", "DIEGO", "FUNNY_VALENTINE", "PUCCHY", "CARS"]



let viliansIndex = 0;


let characterIndex = 0;

updateText()

function updateText(){
    characterIndex ++
    containerEl.innerHTML = `<h1>My Favorite Jojo <hr> vilian = ${vilians[viliansIndex].slice(0, 1) === "I" ? "an" :  "the"} ${vilians[viliansIndex].slice(0, characterIndex)}</h1>`;
    
    if(characterIndex === vilians[viliansIndex].length){
        viliansIndex++
        characterIndex = 0
    }

    if(viliansIndex === vilians.length){
        viliansIndex = 0;
    }
    setTimeout(updateText, 300);
}

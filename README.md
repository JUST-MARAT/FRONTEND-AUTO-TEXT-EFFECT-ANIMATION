# this is the "Auto Text Animation effect"

## this web just view data from variable vilians you can change values them


'''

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

'''
## This code main loop for my project
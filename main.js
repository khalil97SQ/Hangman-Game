// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Array From Letters
let lettersArray = Array.from(letters);

// Select Letters Container
let lettersContainer = document.querySelector(".letters");

// Generate Letters
lettersArray.forEach(letter => {
    
    // Create Span
    let span = document.createElement("span");
    
    // Create Letter Text Node
    let theLetter = document.createTextNode(letter);

    // Append The Letter To Span
    span.appendChild(theLetter);

    // Add Class On Span
    span.className = "letter-box";

    // Append Span To The Letters Container
    lettersContainer.appendChild(span)

});

// Object Of Words + Categories
const words = {
    programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["Prestige", "Inception", "Parasite", "Inerstellar", "Whiplash", "Memento", "Coco", "Up"],
    people: ["Albert Einstein", "Hitchcock", "Alexander","Cleoptra", "Mahatma Ghandi"],
    countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"],
}

// Get Random Property
let allKeys = Object.keys(words);

// Random Number Depend On Keys Length
let randomPropNumber = Math.floor(Math.random() * allKeys.length);
// Category
let randomPropName = allKeys[randomPropNumber];
// Category Words
let randomPropValue = words[randomPropName];

// Random Number Depend On Words
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
// Random Word From Category
let randomValueVlaue = randomPropValue[randomValueNumber];

// Set Category Info
let spanWord = document.querySelector(".game-info .category span").innerHTML = randomPropName;


// Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

// Convert Chosen Word To Array
let lettersAndSpace = Array.from(randomValueVlaue);

// Create Span Depened On Word
lettersAndSpace.forEach(letter => {

    // Create Empty Span 
    let emptySpan = document.createElement("span");
    
    // If Letter Is Space
    if (letter === ' ') {
        emptySpan.className = 'with-space';
    }

    // Append Spans To The Letters Guess Container
    lettersGuessContainer.appendChild(emptySpan);
});

// Select Guess Spans
let guessSpans = document.querySelectorAll(".letters-guess span")

// Set Wrong Attempts
let wrongAttempts = 0;

// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw")

// Handle Clicking On Letters
document.addEventListener("click", (e) => {

    // Set The Choose Status
    let theStatus = false;

    if (e.target.className === 'letter-box') {
        e.target.classList.add("clicked");

        // Get Clecked Letter
        let theCleckedLetter = e.target.innerHTML.toLowerCase();
        
        // The Choosen Word
        let theChoosenWord = Array.from(randomValueVlaue.toLowerCase());

        theChoosenWord.forEach((wordLetter, wordIndex) => {
            
            //If The Clecked Letter Equal To One Of The Choosen Word Letter
            if (theCleckedLetter == wordLetter) {

                // Set Status To Correct
                theStatus = true;

                // Loop On All Guess Spans
                guessSpans.forEach((span, spanIndex) => {
                    if (wordIndex === spanIndex) {
                        span.innerHTML = wordLetter;
                    }
                })
            }
        });

        // Outside Loop
        
        // if Letter Is Wrong
        if (theStatus !== true) {
            
            // Increase The Wrong Attempts
            wrongAttempts++;

            // Add Class Worng On The Draw Element
            theDraw.classList.add(`wrong-${wrongAttempts}`);

            // Play Fail Sound
            document.getElementById("fail").play();

            if (wrongAttempts === 8) {
                endGame();
                lettersContainer.classList.add("finished");
            }
        
        } else {
            // Play Sccess Sound
            document.getElementById("sccess").play();
        }
    }
});

// End Game Function 
function endGame() {
    let div = document.createElement("div");
    let divText = document.createTextNode(`Game Over, The Word Is ${randomValueVlaue}`);
    div.appendChild(divText);
    div.className = 'popup';
    document.body.appendChild(div);
}






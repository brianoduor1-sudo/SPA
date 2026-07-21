const form = document.getElementById("search-form");

const input = document.getElementById("word-input");

const wordElement = document.getElementById("word");

const phoneticElement = document.getElementById("phonetic");

const partElement = document.getElementById("partOfSpeech");

const definitionElement = document.getElementById("definition");

const synonymElement = document.getElementById("synonyms");

const audioElement = document.getElementById("audio");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const word = input.value.trim();

    if(word){

        fetchWord(word);

    }

});

async function fetchWord(word){

    try{

        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        if(!response.ok){

            throw new Error("Word not found");

        }

        const data = await response.json();

        displayWord(data[0]);

    }

    catch(error){

        wordElement.textContent = "Word not found";

        phoneticElement.textContent = "";

        partElement.textContent = "";

        definitionElement.textContent = "";

        synonymElement.textContent = "";

        audioElement.style.display = "none";

    }

}

function displayWord(data){

    wordElement.textContent = data.word;

    phoneticElement.textContent = data.phonetic || "";

    const meaning = data.meanings[0];

    partElement.textContent =
        "Part of Speech: " + meaning.partOfSpeech;

    definitionElement.textContent =
        "Definition: " + meaning.definitions[0].definition;

    if(meaning.synonyms.length){

        synonymElement.textContent =
            "Synonyms: " + meaning.synonyms.join(", ");

    }else{

        synonymElement.textContent =
            "Synonyms: None";

    }

    const audio = data.phonetics.find(item => item.audio);

    if(audio){

        audioElement.src = audio.audio;

        audioElement.style.display = "block";

    }else{

        audioElement.style.display = "none";

    }

}
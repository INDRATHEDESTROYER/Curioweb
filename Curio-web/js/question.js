function normalizeInput(text) {
    return text.replace(/[^a-z0-9\s]/gi, '').trim().toLowerCase();
}

function showMessage() {
    const rawInput = document.getElementById('input').value;
    const input = normalizeInput(rawInput);
    const messageDiv = document.getElementById('message');

    if (input === "") {
        messageDiv.innerHTML = "";
        return;
    }

    const antwoorden = {
        "wat kun je later met deze opleiding doen": "In deze opleiding leer je hoe je zowel websites als games kunt ontwikkelen. Je krijgt de kans om je creativiteit en technische vaardigheden te combineren: van het ontwerpen en bouwen van gebruiksvriendelijke websites tot het creëren van interactieve en spannende games.",
        "hoe groot zijn de klassen": "Gemiddeld zijn de klassen zo’n 20 leerlingen groot."
    };

    const fallbackAntwoorden = [
        "Sorry, dat weet ik niet 🤔",
        "Hmm... daar heb ik geen antwoord op 😅",
        "Dat antwoord heb ik helaas niet voor je 🙈",
        "Goede vraag! Maar dat weet ik niet 🤷‍♂️",
        "Oei, dat moet ik je schuldig blijven 🤔"
    ];

    if (antwoorden[input]) {
        messageDiv.innerHTML = antwoorden[input];
    } else {
        const randomIndex = Math.floor(Math.random() * fallbackAntwoorden.length);
        messageDiv.innerHTML = fallbackAntwoorden[randomIndex];
    }
}

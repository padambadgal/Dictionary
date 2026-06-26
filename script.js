const form = document.querySelector("form")
const resultDiv = document.querySelector(".result")

form.addEventListener("submit", (e) => {
    e.preventDefault();
    getWordInfo(form.elements[0].value);
})


const getWordInfo = async (word) => {
    try {
        resultDiv.innerHTML = "Fetching data...";
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        // alert("Word:" + Word)
        const data = await response.json()
        console.log(data)
        let definitions = data[0].meanings[0].definitions[0]
        resultDiv.innerHTML = `
    <h2><strong>Word:</strong>${data[0].word}<h2>
    <p class="partOfSpeech">${data[0].meanings[0].partOfSpeech}<p>
    <p><strong>Meaning:</strong>${definitions.definition === undefined ? "Not Found" : definitions.definition}<p>
    <p><strong>Example:</strong>${definitions.example === undefined ? "Not Found" : definitions.example}<p>

    `;

        let antonyms = data[0].meanings[0].antonyms;
        let synonyms = data[0].meanings[0].synonyms;

        resultDiv.innerHTML += `<p><strong>Antonyms:</strong></p>`;
        if (antonyms.length === 0) {
            resultDiv.innerHTML += `<span>Not Found</span>`;
        } else {
            for (let i = 0; i < antonyms.length; i++) {
                resultDiv.innerHTML += `<li>${antonyms[i]}</li>`;
            }
        }

        resultDiv.innerHTML += `<p><strong>Synonyms:</strong></p>`;
        if (synonyms.length === 0) {
            resultDiv.innerHTML += `<span>Not Found</span>`;
        } else {
            for (let i = 0; i < synonyms.length; i++) {
                resultDiv.innerHTML += `<li>${synonyms[i]}</li>`;
            }
        }

        resultDiv.innerHTML += `<div><a href="${data[0].sourceUrls}">Read More</a></div>`;

    } catch (error) {
        resultDiv.innerHTML = `<p>Sorry, the word could not be found.</p>`
    }
}
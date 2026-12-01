const weater ={
    temperatur:14,
    description: "باران ملایم",
    minimum: 17,
    maximum :21
};

function renderCurrent (data) {
    const temperaturElement =
        document.querySelector("#current-temperature");
    temperaturElement.textContent = data.temperatur.toLocaleString("fa-IR");
    const descriptionElemnt =
        document.querySelector("#weather-description")
    descriptionElemnt.textContent = data.description;
    const minElemnt =
        document.querySelector("#min-temperature")
    minElemnt.textContent = data.minimum.toLocaleString("fa-IR")
    const maxElemnt =
        document.querySelector("#max-temperature")
    maxElemnt.textContent = data.maximum.toLocaleString("fa-IR")
}

renderCurrent(weater);
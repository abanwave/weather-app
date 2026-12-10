const weater ={
    temperatur:14,
    description: "باران ملایم",
    minimum: 17,
    maximum :21,
    icon:"./assets/weather-rain.png"
};
/*------------------------------------------*/
const cityList = document.querySelector("#city-list");
const  tehranButton = document.querySelector("#city-tehran")
const shirazButton = document.querySelector("#city-shiraz")
const citysearch = document.querySelector("#city-search");
citysearch.addEventListener("click", function () {
  console.log("روی کادر شهر کلیک شد");
  cityList.hidden = false;
});
tehranButton.addEventListener("click", function () {
  citysearch.value = "تهران";
  renderCurrent(tehranWeather);
  cityList.hidden = true;
});
shirazButton.addEventListener("click", function () {
  citysearch.value = "شیراز";
  renderCurrent(shirazWeather);
  cityList.hidden = true;
});
const shirazWeather ={
    temperatur: 24,
    description: "نیمه‌ابری همراه باران",
    minimum:18,
    maximum:30,
    icon:"./assets/Sun-cloud-mid-rain.svg"

}

const tehranWeather ={
    temperatur: 19,
    description: "نیمه‌ابری همراه تگرگ",
    minimum:14,
    maximum:25,
    icon:"./assets/Sun-cloud-hailstone.svg"

}


/*------------------------------------------*/

function renderCurrent (data) {
    const temperaturIcon =
        document.querySelector("#main-weather-icon");
    temperaturIcon.src = data.icon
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

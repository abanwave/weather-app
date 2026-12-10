const weater ={
    temperatur:14,
    description: "باران ملایم",
    minimum: 17,
    maximum :21,
    icon:"./assets/weather-rain.png"
};
/*--city selection and update current weather--*/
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
  renderForecast(tehranForecast);
  cityList.hidden = true;
});
shirazButton.addEventListener("click", function () {
  citysearch.value = "شیراز";
  renderCurrent(shirazWeather);
  renderForecast(shirazForecast);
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

/*--city Forecast update weather--*/
const tehranForecast = [
  {
    day: "چهارشنبه",
    icon: "./assets/Cloud-little-rain.svg",
    description: "باران ریز",
    minimum: 11,
    maximum: 18
  },
  {
    day: "پنج شنبه",
    icon: "./assets/Cloud-mid-rain.svg",
    description: "باران متوسط",
    minimum: 10,
    maximum: 15
  },
  {
    day: "جمعه",
    icon: "./assets/Cloud-3-zap.svg",
    description: "رعد و برق",
    minimum: 7,
    maximum: 12
  },
  {
    day: "شنبه",
    icon: "./assets/Cloud-angled-rain.svg",
    description: "باران مورب",
    minimum: 5,
    maximum: 9
  },
  {
    day: "یکشنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "نیمه ابری",
    minimum: 11,
    maximum: 14
  },
  {
    day: "دوشنبه",
    icon: "./assets/Sun-cloud-hailstone.svg",
    description: "تگرگ",
    minimum: 17,
    maximum: 24
  }
];

const shirazForecast = [
  {
    day: "چهارشنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "نیمه ابری",
    minimum: 15,
    maximum: 28
  },
  {
    day: "پنج شنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "آفتابی",
    minimum: 16,
    maximum: 29
  },
  {
    day: "جمعه",
    icon: "./assets/Cloud-little-rain.svg",
    description: "باران ریز",
    minimum: 14,
    maximum: 26
  },
  {
    day: "شنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "آفتابی",
    minimum: 17,
    maximum: 30
  },
  {
    day: "یکشنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "آفتابی",
    minimum: 18,
    maximum: 31
  },
  {
    day: "دوشنبه",
    icon: "./assets/Cloud-angled-rain.svg",
    description: "باران مورب",
    minimum: 16,
    maximum: 28
  }
];



const forecastList = document.querySelector("#forecast-list");
function renderForecast(forecast) {
forecastList.replaceChildren();
for (const item of forecast) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.textContent = item.day;
    row.append(cell);
    forecastList.append(row);   
    const iconCell = document.createElement("td");
    const iconImage = document.createElement("img");

    iconImage.src = item.icon;
    iconImage.alt = item.description;
    iconImage.classList.add("forecast__cloud-img");

    iconCell.append(iconImage);
    row.append(iconCell);
    const maxCell = document.createElement("td");
    maxCell.textContent = item.maximum.toLocaleString("fa-IR") + "° حداکثر";
    row.append(maxCell);
    const minCell = document.createElement("td");
    minCell.textContent = item.minimum.toLocaleString("fa-IR") + "° حداقل";
    row.append(minCell);
    
} }
renderForecast(tehranForecast);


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

renderCurrent(tehranWeather);

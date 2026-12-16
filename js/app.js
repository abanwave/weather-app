const today = new Date();

const persianDate = today.toLocaleDateString("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long"
});
const todayDate =
   document.querySelector("#current-date-card")
todayDate.textContent = persianDate
/*--city selection and update current weather--*/
const cityList = document.querySelector("#city-list");
const  tehranButton = document.querySelector("#city-tehran")
const shirazButton = document.querySelector("#city-shiraz")
const citysearch = document.querySelector("#city-search");
const overlay = document.querySelector("#overlay");
citysearch.addEventListener("click", function () {
  cityList.hidden = false;
  overlay.hidden = false;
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
    description: "نیمه‌ابری همراه باران",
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
    description: "نیمه‌ابری همراه باران",
    minimum: 17,
    maximum: 30
  },
  {
    day: "یکشنبه",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    description: "نیمه‌ابری همراه باران",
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
/*---------weater Description&Icon--------------*/  

const weatherConditions = [
    { codes: [0, 1, 2], description: "صاف تا نیمه‌ابری", icon: "./assets/Sun-cloud-mid-rain.svg" },

    { codes: [3, 45, 48], description: "ابری یا مه‌آلود", icon: "./assets/Cloud-little-rain.svg" },

    { codes: [51, 53, 56, 61, 66, 80], description: "بارش سبک", icon: "./assets/Cloud-little-rain.svg" },

    { codes: [55, 57, 63, 65, 67, 81, 82], description: "بارش متوسط تا شدید", icon: "./assets/Cloud-angled-rain.svg" },

    { codes: [71, 73, 75, 77, 85, 86], description: "بارش برف", icon: "./assets/Sun-cloud-hailstone.svg" },

    { codes: [95, 97], description: "رعد و برق", icon: "./assets/Cloud-3-zap.svg" },

    { codes: [96, 99], description: "رعد و برق همراه تگرگ", icon: "./assets/Sun-cloud-hailstone.svg" }
];

function weatherCode(code) {
    return weatherConditions.find(item => item.codes.includes(code)) 
        ?? weatherConditions[1];
}

/*-----------longitude&latitude-------------*/
const Geographia =[
  {
    city: "tehran",
    name: "تهران",
    longitude: 51.39,
    latitude: 35.69,
  },
  {
    city: "shiraz",
    name: "شیراز",
    longitude: 52.58,
    latitude: 29.59, 
  }
]


/*const cityGeographiaData = j */

async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7`;
    const response = await fetch(url);
    const data = await response.json();

    return data;
}
/*---------loadCity-------*/  

async function loadWeather(city) {
    overlay.hidden = true;
    cityList.hidden = true;  
    const loading = document.querySelector("#loading");
    const weathercontent = document.querySelector(".weather-app__content");
    const errorMessage = document.querySelector("#error-message");
    try {
      errorMessage.hidden = true;
      citysearch.value = city.name;
      loading.hidden = false;
      weathercontent.hidden = true;
      const weather = await getWeather(city.latitude, city.longitude);
      loading.hidden = true;
      weathercontent.hidden = false;
      const readyWeather = currentWeather(weather);
      const readyForecat = forecastWeather(weather);
      renderForecast(readyForecat);
      renderCurrent(readyWeather);
    } catch (error) {
      loading.hidden = true;
      errorMessage.hidden = false;
    }
}
overlay.addEventListener("click", function () {
    overlay.hidden = true;
    cityList.hidden = true;
});
/*-----------------------*/  

tehranButton.addEventListener("click", function () {
    loadWeather(Geographia[0]);
});
shirazButton.addEventListener("click", function () {
    loadWeather(Geographia[1]);
});
/*---------convertCurrentWeather--------------*/  
function currentWeather(weather) {
  const convertCurrent = {
    temperatur: weather.current.temperature_2m,
    minimum: weather.daily.temperature_2m_min[0],
    maximum: weather.daily.temperature_2m_max[0],
    description: weatherCode(weather.current.weather_code).description,
    icon: weatherCode(weather.current.weather_code).icon
  };
  return convertCurrent;
}

/*---------convertForecast--------------*/  
function forecastWeather(weather) {
    const convertForecast = [];

    for (let i = 1 ; i<=6 ; i++ ){
      const date = new Date(weather.daily.time[i] + "T00:00:00");
      const day = date.toLocaleDateString("fa-IR", { weekday: "long" });
      const item ={
        minimum: weather.daily.temperature_2m_min[i],
        maximum: weather.daily.temperature_2m_max[i],
        description: weatherCode(weather.daily.weather_code[i]).description,
        icon: weatherCode(weather.daily.weather_code[i]).icon,
        day: day
      }
      convertForecast.push(item);
    }
    return convertForecast;
}
/*------------------------------------------*/

function renderCurrent (data) {
    const temperaturIcon =
        document.querySelector("#main-weather-icon");
    temperaturIcon.src = data.icon
    const temperaturElement =
        document.querySelector("#current-temperature");
    temperaturIcon.alt = data.description;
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


function updateDate(){
    const today = new Date();
    const persianDate = formatter.format(today);
    const todayDate =
    document.querySelector("#current-date-card")
    todayDate.textContent = persianDate  
}
const formatter = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    weekday: "long",
    day: "numeric",
    month: "long"
});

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
/*---------weater Description&Icon--------------*/  
/*
const weatherConditions = [
    { codes: [0, 1, 2], description: "صاف تا نیمه‌ابری", icon: "./assets/Sun-cloud-mid-rain.svg" },

    { codes: [3, 45, 48], description: "ابری یا مه‌آلود", icon: "./assets/Cloud-little-rain.svg" },

    { codes: [51, 53, 56, 61, 66, 80], description: "بارش سبک", icon: "./assets/Cloud-little-rain.svg" },

    { codes: [55, 57, 63, 65, 67, 81, 82], description: "بارش متوسط تا شدید", icon: "./assets/Cloud-angled-rain.svg" },

    { codes: [71, 73, 75, 77, 85, 86], description: "بارش برف", icon: "./assets/Sun-cloud-hailstone.svg" },

    { codes: [95, 97], description: "رعد و برق", icon: "./assets/Cloud-3-zap.svg" },

    { codes: [96, 99], description: "رعد و برق همراه تگرگ", icon: "./assets/Sun-cloud-hailstone.svg" }
];*/
const weatherConditions = [
    { codes: [0, 1], description: "آسمان صاف", icon: "clear-sky-0", shared: false },

    { codes: [2], description: "نیمه‌ابری", icon: "partly-cloudy-2", shared: false },

    { codes: [3], description: "کاملاً ابری", icon: "overcast-3", shared: true },

    { codes: [45, 48], description: "مه‌آلود", icon: "overcast-3", shared: true },

    { codes: [51, 53, 55], description: "نم‌باران", icon: "drizzle-light-rain-51-61", shared: false },

    { codes: [56, 57], description: "نم‌باران یخ‌زن", icon: "drizzle-light-rain-51-61", shared: false },

    { codes: [61, 80], description: "باران سبک", icon: "slanting-rain-61", shared: false },

    { codes: [63, 81], description: "باران متوسط", icon: "moderate-rain-63", shared: false },

    { codes: [65, 82], description: "باران شدید", icon: "heavy-rain-65", shared: false },

    { codes: [66], description: "باران یخ‌زن سبک", icon: "slanting-rain-61", shared: false },

    { codes: [67], description: "باران یخ‌زن شدید", icon: "heavy-rain-65", shared: false },

    { codes: [71, 85], description: "برف سبک", icon: "light-snowfall-71", shared: false },

    { codes: [73], description: "برف متوسط", icon: "moderate-snowfall-73", shared: false },

    { codes: [75, 86], description: "برف شدید", icon: "heavy-snowfall-75", shared: true },

    { codes: [77], description: "دانه‌های برف", icon: "snow-grains-77", shared: false },

    { codes: [95], description: "رعدوبرق", icon: "thunderstorm-95", shared: false },

    { codes: [97], description: "رعدوبرق شدید", icon: "heavy-thunderstorm-97", shared: true },

    { codes: [96, 99], description: "رعدوبرق همراه با تگرگ", icon: "hail-unmapped", shared: false }
];
function getWeatherIcon(condition) {
    const hour = new Date().getHours();
    const theme = changTheme(hour);

    let prefix;

    if (condition.shared) {
        prefix = "shared";
    } else {
        prefix = theme;
    }

    return `./assets/weather/${prefix}-${condition.icon}.svg`;
}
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
    if (!response.ok) {
    throw new Error("خطا در دریافت اطلاعات هوا");
    }
    const data = await response.json();

    return data;
}
/*---------loadCity-------*/  
let lastRequest = 0;
let lastWeather = null;
async function loadWeather(city) {
    const requestId = ++lastRequest;
    overlay.hidden = true;
    cityList.hidden = true;  
    const loading = document.querySelector("#loading");
    const weathercontent = document.querySelector(".weather-app__content");
    const errorMessage = document.querySelector("#error-message");
    try {
      errorMessage.hidden = true;
      citysearch.value = city.name;
      localStorage.setItem("selectedCity",city.city)
      loading.hidden = false;
      weathercontent.hidden = true;
      const weather = await getWeather(city.latitude, city.longitude);
      if (requestId !== lastRequest) {
          return;
      }   
      lastWeather = weather;               
      const readyWeather = currentWeather(weather);
      const readyForecat = forecastWeather(weather);     
      renderForecast(readyForecat);
      renderCurrent(readyWeather);
      loading.hidden = true;
      weathercontent.hidden = false;       
    } catch (error) {
      if (requestId !== lastRequest) {
          return;
      }            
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
    icon: getWeatherIcon(weatherCode(weather.current.weather_code))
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
        icon: getWeatherIcon(weatherCode(weather.daily.weather_code[i])),
        day: day
      }
      convertForecast.push(item);
    }
    return convertForecast;
}
/*-------------updateThemeByTime------------*/
function changTheme(hour) {
    if (hour >= 6 && hour < 18) {
        return "day";
    } else {
        return "night";
    }
}

function updateTheme() {
    const themeTime = new Date().getHours();
    const theme = changTheme(themeTime);

    const wasNight = document.documentElement.classList.contains("night");
    const isNight = theme === "night";

    if (theme === "night") {
        document.documentElement.classList.add("night");
    } else {
        document.documentElement.classList.remove("night");
    }

    if (wasNight !== isNight && lastWeather !== null) {
        renderCurrent(currentWeather(lastWeather));
        renderForecast(forecastWeather(lastWeather));
    }
}


/*----------------SetInterval----------------*/
function scheduleUpdates() {
    updateTheme();
    updateDate();

    setInterval(function () {
        updateTheme();
        updateDate();
    }, 30000);
}

scheduleUpdates();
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
const savedCity = localStorage.getItem("selectedCity");

const selectedCity = Geographia.find(item => item.city === savedCity)
    ?? Geographia[0];

loadWeather(selectedCity);
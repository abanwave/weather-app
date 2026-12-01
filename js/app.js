console.log("به اپلیکیشن آب‌وهوا خوش آمدید!");
console.log("فایل جاوااسکریپت با موفقیت به HTML متصل شد.");
/*const title = document.querySelector("#title");
title.textContent = "Weather App";*/
const weater ={
    temperatur:22,
    description: "آفتابی",
    minimum: 3,
    maximum :38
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
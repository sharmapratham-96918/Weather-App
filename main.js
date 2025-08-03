const input = document.querySelector("input");
const form = document.querySelector("form");
const h1 = document.querySelector("h1");
const h2 = document.querySelector("h2");
const p = document.querySelector("p");
const img = document.querySelector("img");
const card = document.querySelector("#w-card");

const fetchWeather = async (e) => {
  e.preventDefault();

  try {
    const response =
      await fetch(`https://api.weatherapi.com/v1/current.json?key=2223abc6984541ffbb370736252402&q=${input.value}&aqi=yes
`);
    const data = await response.json();
    h1.innerText = data.current.temp_c;
    h2.innerText = data.location.name;
    p.innerText = data.current.condition.text;
    img.setAttribute("src", data.current.condition.icon);
    card.className =
      "card p-5 my-5 d-flex align-items-center justify-center flex-col";
  } catch (error) {
    window.alert("Enter a valid city name");
  }

  form.reset();
};

form.addEventListener("submit", fetchWeather);

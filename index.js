const celsius = document.getElementById("celsius");
const fahrenheit = document.getElementById("fahrenheit");
const kelvin = document.getElementById("kelvin");

celsius.addEventListener("input", () => {
  if (celsius.value) {
    let celsiusToKelvin = parseFloat(celsius.value) + 273.15;
    let celsiusTofahrenheit = (celsius.value * 9) / 5 + 32;
    fahrenheit.value = celsiusTofahrenheit;
    kelvin.value = celsiusToKelvin;
  } else {
    fahrenheit.value = "";
    kelvin.value = "";
  }
});

fahrenheit.addEventListener("input", () => {
  if (fahrenheit.value) {
    let fahrenheitToCelsius = (fahrenheit.value - 32) * (5 / 9);
    let fahrenheitTokelvin = (fahrenheit.value - 32) * (5 / 9) + 273.15;

    celsius.value = fahrenheitToCelsius;
    kelvin.value = fahrenheitTokelvin;
  } else {
    celsius.value = "";
    kelvin.value = "";
  }
});

kelvin.addEventListener("input", () => {
  if (kelvin.value) {
    let kelvinToCelsis = kelvin.value - 273.15;
    let kelvinToFahrenheit = (kelvin.value - 273.15) * (9 / 5) + 32;
    celsius.value = kelvinToCelsis;
    fahrenheit.value = kelvinToFahrenheit;
  } else {
    celsius.value = "";
    fahrenheit.value = "";
  }
});

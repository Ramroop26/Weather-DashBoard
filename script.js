


const apiKey = "2dcaee03468317f49e4d1171a3416a49"; // 🔑 Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  const data = await response.json();

  if (data.cod !== 200) {
    alert("City not found!");
    return;
  }

  document.getElementById("location").innerText = `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").innerText = `Temperature: ${Math.round(data.main.temp)}°C`;
  document.getElementById("description").innerText = data.weather[0].main;
  document.getElementById("feels").innerText = `Feels like: ${Math.round(data.main.feels_like)}°C`;

  const iconCode = data.weather[0].icon;
  document.getElementById("icon").innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather Icon">`;
}


function toggleMode() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDark); // Optional: Remember choice
}

// Auto-apply saved mode
window.onload = function () {
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode === 'true') {
    document.body.classList.add('dark-mode');
    document.getElementById('modeToggle').checked = true;
  }
};

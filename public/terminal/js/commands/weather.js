terminal.addCommand("weather", async () => {
  let position
  try {
    position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 15000 })
    })
  } catch {
    terminal.printError("Couldn't get your location. Allow location access for this site and try again.")
    return
  }

  const { latitude: lat, longitude: lon } = position.coords
  terminal.printLine("Getting weather data for your location...")

  try {
    // Open-Meteo: free weather data, no key needed
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
    const { current } = await fetch(url).then(r => r.json())

    const codes = {
      0: ["clear sky", "☀️"], 1: ["mainly clear", "🌤️"], 2: ["partly cloudy", "⛅"], 3: ["overcast", "☁️"],
      45: ["fog", "🌫️"], 48: ["fog", "🌫️"], 51: ["light drizzle", "🌦️"], 53: ["drizzle", "🌦️"], 55: ["heavy drizzle", "🌧️"],
      61: ["light rain", "🌦️"], 63: ["rain", "🌧️"], 65: ["heavy rain", "🌧️"], 71: ["light snow", "🌨️"], 73: ["snow", "🌨️"],
      75: ["heavy snow", "❄️"], 80: ["rain showers", "🌦️"], 81: ["rain showers", "🌧️"], 82: ["heavy showers", "⛈️"],
      95: ["thunderstorm", "⛈️"], 96: ["thunderstorm with hail", "⛈️"], 99: ["thunderstorm with hail", "⛈️"],
    }
    const [text, icon] = codes[current.weather_code] || ["", ""]

    terminal.printLine(`Now: ${current.temperature_2m}°C (feels like ${current.apparent_temperature}°C), ${text} ${icon}`)
    terminal.printLine(`Humidity ${current.relative_humidity_2m}%, wind ${current.wind_speed_10m} km/h`)
  } catch {
    terminal.printError("Failed to get weather data.")
  }
}, {
  description: "Get the current weather"
})

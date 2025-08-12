// 🐶 Random Dog
function getDogImage() {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(res => res.json())
    .then(data => {
      document.getElementById('dog-output').innerHTML = `<img src="${data.message}" alt="Dog" />`;
    })
    .catch(err => {
      document.getElementById('dog-output').innerHTML = `<p>Error fetching dog image.</p>`;
    });
}

// 🐱 Random Cat
function getCatImage() {
  fetch('https://api.thecatapi.com/v1/images/search')
    .then(res => res.json())
    .then(data => {
      document.getElementById('cat-output').innerHTML = `<img src="${data[0].url}" alt="Cat" />`;
    })
    .catch(err => {
      document.getElementById('cat-output').innerHTML = `<p>Error fetching cat image.</p>`;
    });
}

// ☀️ Weather Info (New York City example)
function getWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current_weather=true')
    .then(res => res.json())
    .then(data => {
      const weather = data.current_weather;
      document.getElementById('weather-output').innerHTML = `
        <p>Temperature: ${weather.temperature}°C</p>
        <p>Windspeed: ${weather.windspeed} km/h</p>
      `;
    })
    .catch(err => {
      document.getElementById('weather-output').innerHTML = `<p>Error fetching weather data.</p>`;
    });
}

// 💱 Currency Rates
function getExchangeRates() {
  // Fetch rates first
  fetch('https://api.exchangerate.host/latest?base=USD&symbols=EUR,GBP')
    .then(res => res.json())
    .then(rateData => {
      const rates = rateData.rates;
      let output = `<p>USD to EUR: ${rates.EUR.toFixed(2)}</p>`;
      output += `<p>USD to GBP: ${rates.GBP.toFixed(2)}</p>`;
      // Now fetch symbols
      fetch('https://api.exchangerate.host/symbols')
        .then(res => res.json())
        .then(symbolData => {
          const symbols = symbolData.symbols;
          const codes = Object.keys(symbols);
          output += '<h4>Sample Currencies:</h4><ul>';
          for (let i = 0; i < 20 && i < codes.length; i++) {
            const code = codes[i];
            output += `<li><strong>${code}</strong>: ${symbols[code].description}</li>`;
          }
          output += '</ul>';
          output += `<p>Showing 20 of ${codes.length} currencies.</p>`;
          document.getElementById('currency-output').innerHTML = output;
        })
        .catch(err => {
          document.getElementById('currency-output').innerHTML = output + '<p>Error fetching currency symbols.</p>';
        });
    })
    .catch(err => {
      document.getElementById('currency-output').innerHTML = `<p>Error fetching exchange rates.</p>`;
    });
}

// 🎮 Trending Movies (requires TMDB API key)
function getMovies() {
  const apiKey = '5091e0de75f15b5eb96955ae9b13ab6b'; // Replace with your actual TMDB key
  fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      const movies = data.results.slice(0, 5);
      document.getElementById('movies-output').innerHTML = movies.map(movie => `
        <p><strong>${movie.title}</strong> (${movie.release_date})</p>
      `).join('');
    })
    .catch(err => {
      document.getElementById('movies-output').innerHTML = `<p>Error fetching movie data.</p>`;
    });
}

// 🧑‍💻 GitHub User
function getGitHubUser() {
  const username = document.getElementById('github-username').value.trim() || 'octocat';
  document.getElementById('github-output').innerHTML = '<p>Loading...</p>';
  fetch(`https://api.github.com/users/${username}`)
    .then(res => {
      if (!res.ok) throw new Error('User not found');
      return res.json();
    })
    .then(data => {
      document.getElementById('github-output').innerHTML = `
        <img src="${data.avatar_url}" alt="GitHub Avatar" width="100" />
        <p><strong>${data.login}</strong></p>
        <p>${data.bio || 'No bio available.'}</p>
      `;
    })
    .catch(err => {
      document.getElementById('github-output').innerHTML = `<p>Error fetching GitHub user.</p>`;
    });
}

// 🤣 Random Joke
function getJoke() {
  fetch('https://v2.jokeapi.dev/joke/Any')
    .then(res => res.json())
    .then(data => {
      const joke = data.type === 'single' ? data.joke : `${data.setup}<br>${data.delivery}`;
      document.getElementById('joke-output').innerHTML = `<p>${joke}</p>`;
    })
    .catch(err => {
      document.getElementById('joke-output').innerHTML = `<p>Error fetching joke.</p>`;
    });
}

// 📚 Public APIs
function getPublicApiInfo() {
  fetch('https://www.boredapi.com/api/activity')
    .then(res => res.json())
    .then(data => {
      document.getElementById('publicapi-output').innerHTML = `
        <p><strong>Activity:</strong> ${data.activity}</p>
        <p>Type: ${data.type}</p>
        <p>Participants: ${data.participants}</p>
      `;
    })
    .catch(err => {
      document.getElementById('publicapi-output').innerHTML = `<p>Error fetching activity suggestion.</p>`;
    });
}// Connect to the APIs and make it happen :)



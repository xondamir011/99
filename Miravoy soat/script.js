function updateWorldClock() {
  const cities = document.querySelectorAll('.city');

  cities.forEach(city => {
    const zone = city.dataset.zone;
    const now = new Date().toLocaleString('en-US', { timeZone: zone });
    const date = new Date(now);

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    city.querySelector('.time').textContent = `${hours}:${minutes}:${seconds}`;
  });
}

setInterval(updateWorldClock, 1000);
updateWorldClock();
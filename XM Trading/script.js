const ctx = document.getElementById("chart").getContext("2d");
const closeBtn = document.getElementById("closeBtn");
const resultEl = document.getElementById("result");
const statusEl = document.getElementById("status");
const priceEl = document.getElementById("price");
const currencySelect = document.getElementById("currencySelect");

let prices = [100]; // boshlang'ich narx
let labels = [0];   // vaqt
let step = 0;
let currency = "$"; // default USD

let openTrade = null; // foydalanuvchi ochgan savdo
let totalProfit = 0;  // umumiy foyda/zarar

// Valyuta tanlash
currencySelect.addEventListener("change", (e) => {
  currency = e.target.value;
});

const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [{
      label: "USD/UZS",
      data: prices,
      borderColor: "lime",
      backgroundColor: "rgba(0,255,0,0.2)",
      tension: 0.3,
    }]
  },
  options: {
    scales: {
      x: {
        title: { display: true, text: "Time (sec)", color: "white" },
        ticks: { color: "white" }
      },
      y: {
        title: { display: true, text: "Price", color: "white" },
        ticks: { color: "white" }
      }
    },
    plugins: {
      legend: { labels: { color: "white" } }
    }
  }
});

// Har sekundda grafikni yangilash
setInterval(() => {
  step++;
  let last = prices[prices.length - 1];
  let next = last + (Math.random() * 2 - 1); // +/- 1 oralig'ida o'zgaradi
  prices.push(next);
  labels.push(step);

  if (prices.length > 20) {
    prices.shift();
    labels.shift();
  }

  chart.update();

  // Narxni valyuta bilan chiqarish
  priceEl.textContent = `Narx: ${next.toFixed(2)} ${currency}`;

  // Agar trade ochilgan bo‘lsa, foyda/zararni hisoblash
  if (openTrade) {
    let diff = (next - openTrade.price) * openTrade.type;
    let profit = diff.toFixed(2);
    statusEl.textContent = `${openTrade.action} ochilgan narx: ${openTrade.price.toFixed(2)} ${currency} | Joriy: ${next.toFixed(2)} ${currency} | P/L: ${profit} ${currency}`;
  }
}, 1000);

// BUY tugmasi
document.getElementById("buyBtn").addEventListener("click", () => {
  openTrade = {
    action: "BUY",
    price: prices[prices.length - 1],
    type: 1 // BUY = +1
  };
  statusEl.textContent = `BUY ochildi: ${openTrade.price.toFixed(2)} ${currency}`;
});

// SELL tugmasi
document.getElementById("sellBtn").addEventListener("click", () => {
  openTrade = {
    action: "SELL",
    price: prices[prices.length - 1],
    type: -1 // SELL = -1
  };
  statusEl.textContent = `SELL ochildi: ${openTrade.price.toFixed(2)} ${currency}`;
});

// Close tugmasi
closeBtn.addEventListener("click", () => {
  if (!openTrade) {
    alert("Savdo ochilmagan!");
    return;
  }

  const currentPrice = prices[prices.length - 1];
  const diff = (currentPrice - openTrade.price) * openTrade.type;

  totalProfit += diff;

  resultEl.textContent = `✅ Savdo yopildi. Natija: ${diff.toFixed(2)} ${currency} | Umumiy balans: ${totalProfit.toFixed(2)} ${currency}`;
  openTrade = null; // savdoni yopamiz
});
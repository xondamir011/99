const searchInput = document.querySelector("#search");
const micBtn = document.querySelector("#micBtn");
const cards = document.querySelectorAll(".card");

function search() {
  const value = searchInput.value.toLowerCase();
  let found = false;
  
  cards.forEach(card => {
    if (card.textContent.toLowerCase().includes(value)) {
      card.style.display = "block";
      found = true;
    } else {
      card.style.display = "none";
    }
  });

  if (!found && value !== "") {
    alert("❌ Bunday mahsulot topilmadi!");
  }
}
searchInput.addEventListener("keyup", search);

micBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "uz-UZ"; 
  recognition.start();

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    searchInput.value = text; 
    search(); 
  };
});
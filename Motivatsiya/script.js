const motivations = {
  "Garold Jenin":
    "Biznesda sen yoki pul topasan, yoki tajriba. Sen tajribani ol, pul esa o‘zi keladi.",
  "Jon Devison":
    "Har qanday yutuq turi uchun qat’iyatchalik boshqa biror muhim sifat bor deb o‘ylamayman.",
  "Aleksandr Dyuma":
    "Hayotda inson uchun muvaffaqiyatning sirlaridan biri, qulay vaziyat kelganda undan foydalanmoqlikka tayyor turishdir.",
  "Bill Gates":
    "Sizning eng baxtsiz mijozlaringiz – sizning eng katta o‘rganish manbangiz hisoblanadi.",
  "Alisher Navoiy":
    "*** kda bahor Abdulla Qahhor dedi Mashrab, ** gini qashlab, buni eshitgan Navoiy , bolib qolipti ***."
    
};

function generate() {
  let authors = Object.keys(motivations);
  let author = authors[Math.floor(Math.random() * authors.length)];
  let motivation = motivations[author];
  
  document.querySelector("#motivatsion").textContent = motivation;
  document.querySelector("#author").textContent = author;
}
document.querySelector("#generate").addEventListener("click", generate);
const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "" ;
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval (display.value);
  } catch {
    display.value = 'Xatolik';
  }
}
document.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    calculate();
  }
});
  
function step() {
  return new Promise ((resolve) => {
    setTimeout(() => resolve ('data keldi') , 2000);
  })
}

 async function data() {
  const data = await step()
   console.log(data);
   
 }
data()

   for (let i = 1 ; i <= 100; i++) {
     if( i %  15 === 0)
      console.log('fizzbuzz');
      else if (i % 3 === 0)
        console.log('fizz');
      else if (i % 5 === 0)
        console.log(5 === 0);
        else console.log(i);     
   } 
    
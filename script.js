const display = document.getElementById("display");

function append(value) {
  if(value==='='){
    calculate();
  }
  else{
  display.value += value;
  }
}

function del() {
  display.value = display.value.slice(0, 0);
}


function calculate() {
  try {
    display.value = eval(display.value);  
  } catch (error) {
    display.value = "Error";
  }
}
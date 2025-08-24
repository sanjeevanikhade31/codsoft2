let display = document.getElementById("display");

function appendValue(val) {
  playClick(val);
  if (display.innerText === "0") {
    display.innerText = val;
  } else {
    display.innerText += val;
  }
}

function clearDisplay() {
  playClick("clear");
  display.innerText = "0";
}

function deleteLast() {
  playClick("delete");
  display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
  playClick("equal");
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = "Error";
  }
}

function playClick(type) {
  let audio = new Audio(`sounds/${type}.mp3`);
  audio.play();
}
let seconds1 = 3600;
const t1 = document.querySelector("#timer1");
const msg1 = document.querySelector("#msg1");

function updateTimer1() {
  const m = Math.floor(seconds1 / 60);
  const s = seconds1 % 60;
  t1.textContent = `${Math.floor(m / 60)}:${(m % 60)
    .toString()
    .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  if (m === 30 && s === 0)
    msg1.textContent = " Залишилось менше половини часу!";
  if (seconds1-- <= 0) {
    clearInterval(interval1);
    msg1.textContent = " Час вийшов!";
  }
}
updateTimer1();
const interval1 = setInterval(updateTimer1, 1000);



const t2 = document.querySelector("#timer2");
const b2 = document.querySelector("#btn2");
const c2 = document.querySelector("#circle2");

let ms2 = 30000;
let int2 = null;

function render2() {
  t2.textContent = (ms2 / 1000).toFixed(2) + " с";
}

function stop2() {
  if (int2 !== null) {
    clearInterval(int2);
    int2 = null;
  }
}

function start2() {
  stop2();
  ms2 = 30000;
  b2.disabled = true;
  c2.classList.remove("pulse");
  c2.style.background = "gray";
  render2();
  int2 = setInterval(() => {
    ms2 -= 10;
    if (ms2 <= 10000) {
      c2.style.background = "red";
      c2.classList.add("pulse");
    }
    if (ms2 <= 0) {
      stop2();
      b2.disabled = false;
      c2.classList.remove("pulse");
      c2.style.background = "gray";
    }
    render2();
  }, 10);
}

start2();
b2.addEventListener("click", start2);
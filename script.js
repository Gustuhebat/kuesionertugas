const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const finalMessage = document.getElementById("finalMessage");

// Step 1
btn1.addEventListener("click", () => {
  btn1.disabled = true;
  btn2.disabled = false;
  alert("yahaa gada apa apaan, lanjut pertanyaan 2");
});

// Step 2
btn2.addEventListener("click", () => {
  btn2.disabled = true;
  btn3.disabled = false;
  alert("yahaa gaada juga, lanjut pertanyaan 3");
});

// Step 3
btn3.addEventListener("click", () => {
  btn3.disabled = true;
  finalMessage.classList.remove("hidden");
  alert("gaada juga sih, liat aja setelah ini 🎉");
});

const form = document.getElementById("calc");
const priceInput = document.getElementById("price");
const discountInput = document.getElementById("discount");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");

// Accept only plain non-negative numbers like 12, 12.5 or .5
const isNumber = (value) => /^\d*\.?\d+$/.test(value.trim());

const calculateFinalPrice = (price, discount) => {
  const saved = (price * discount) / 100;
  return { saved, final: price - saved };
};

const showError = (message, ...badInputs) => {
  errorBox.textContent = message;
  [priceInput, discountInput].forEach((i) => i.classList.toggle("bad", badInputs.includes(i)));
  result.hidden = true;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!isNumber(priceInput.value)) return showError("Enter a valid price (numbers only).", priceInput);
  if (!isNumber(discountInput.value)) return showError("Enter a valid discount (numbers only).", discountInput);

  const price = parseFloat(priceInput.value);
  const discount = parseFloat(discountInput.value);

  if (discount > 100) return showError("Discount can't be more than 100%.", discountInput);

  const { saved, final } = calculateFinalPrice(price, discount);
  showError("");
  document.getElementById("saved").textContent = saved.toFixed(2);
  document.getElementById("final").textContent = final.toFixed(2);
  result.hidden = false;
});

form.addEventListener("reset", () => showError(""));
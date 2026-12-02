const input = document.querySelector("#nameInput");
const output = document.querySelector("#output");

document.querySelector("#h1Btn").addEventListener("click", () => {
  output.textContent = `Hello, ${input.value}!`;
});
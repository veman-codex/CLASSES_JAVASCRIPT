const input1 = document.querySelector("#nameInput");
const input2 = document.querySelector("#emailInput");
const input3 = document.querySelector("#numberInput");
const input4 = document.querySelector("#passwordInput");

const output1 = document.querySelector("#nameOutput");
const output2 = document.querySelector("#emailOutput");
const output3 = document.querySelector("#phoneOutput");
const output4 = document.querySelector("#passwordOutput");

document.querySelector("#hiBtn").addEventListener("click", () => {
    output1.textContent = `Your name is: ${input1.value}!`;
    output2.textContent = `Your email is: ${input2.value}!`;
    output3.textContent = `Your number is: ${input3.value}!`;
    output4.textContent = `Your password is: ${input4.value}!`;
});




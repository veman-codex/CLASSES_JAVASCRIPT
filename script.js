const title = document.querySelector("#title");
title.textContent = "Welcome!";
title.style.color = "red";
title.style.backgroundColor = "pink";
title.classList.add("big");
title.classList.remove("big");
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> welcome";

const note = document.querySelector(".note1");
note.style.backgroundColor = "green";
note.style.color = "black";

const notes = document.querySelectorAll(".note2");
notes.forEach(note => {
    note.style.backgroundColor = "blue";
    note.style.color = "black";
});

const btn = document.querySelector("#btn");
btn.style.backgroundColor = "lightgray";
btn.style.color = "black";
btn.style.borderRadius = "10px";
btn.style.width = "170px";
btn.style.height = "70px";
btn.style.fontSize = "18px";
btn.style.fontWeight = "bold";
btn.addEventListener("click", function() {
    alert("You clicked me");
});


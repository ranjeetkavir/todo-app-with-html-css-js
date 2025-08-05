let inputText = document.querySelector("#inptext");
let button = document.querySelector("#btn");
let inputalert = document.querySelector(".small");
let outerbox = document.querySelector("#itembox");

button.addEventListener("click", function (e) {
  e.preventDefault();

  if (inputText.value.trim() === "") {
    inputalert.style.display = "initial";
    setTimeout(() => {
      inputalert.style.display = "none";
    }, 2000);
  } else {
    let newElement = document.createElement("div");
    newElement.classList.add("items");
    newElement.style.height = "200px";
    newElement.style.width = "200px";
    newElement.style.border = "2px solid #d1d5db";
    newElement.style.position = "relative";
    newElement.style.padding = "10px";
    
    // Date and Time Setup
let currentDate = new Date();
let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let dayName = days[currentDate.getDay()];
let date = currentDate.getDate();
let month = months[currentDate.getMonth()];
let year = currentDate.getFullYear();

// Time Formatting
let hours = currentDate.getHours();
let minutes = currentDate.getMinutes();
let ampm = hours >= 12 ? 'PM' : 'AM';
hours = hours % 12;
hours = hours ? hours : 12; // 0 becomes 12
minutes = minutes < 10 ? '0' + minutes : minutes;

let time = `${hours}:${minutes} ${ampm}`;

// Final Output
newElement.innerHTML = `<strong>${dayName}</strong>, ${date} ${month} ${year} - ${time}`;

    // Random bg color
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    newElement.style.backgroundColor = `rgb(${r},${g},${b})`;

    // Text span
    let textSpan = document.createElement("span");
    textSpan.textContent = inputText.value;

    // Actions div with buttons
    let actions = document.createElement("div");
    actions.className = "actions";

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    newElement.appendChild(textSpan);
    newElement.appendChild(actions);

    outerbox.appendChild(newElement);

    inputText.value = "";
  }
});

// ✅ Event Delegation: One listener for all buttons
outerbox.addEventListener("click", function (e) {
  // DELETE
  if (e.target.classList.contains("delete-btn")) {
    const itemBox = e.target.closest(".items");
    itemBox.remove();
  }

  // EDIT
  if (e.target.classList.contains("edit-btn")) {
    const itemBox = e.target.closest(".items");
    const span = itemBox.querySelector("span");
    const newText = prompt("Update todo:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText;
    }
  }
});

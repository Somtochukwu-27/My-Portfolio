const task = document.getElementById("task");
const description = document.getElementById("description");
const start_date = document.getElementById("start-date");
const end_date = document.getElementById("end-date");
const add = document.getElementById("add");
const error1 = document.getElementById("error1");
const error3 = document.getElementById("error3");
const error4 = document.getElementById("error4");

add.addEventListener("click", function () {
  // clear old messages
  error1.textContent = "";
  error3.textContent = "";
  error4.textContent = "";

  const taskText = task.value.trim();
  const descText = description.value.trim();
  const start = start_date.value;
  const end = end_date.value;

  let valid = true;
  if (taskText === "") {
    error1.textContent = "Please enter a task";
    valid = false;
  }
  if (start === "") {
    error3.textContent = "Please enter a start date";
    valid = false;
  }
  if (end === "") {
    error4.textContent = "Please enter an end date";
    valid = false;
  } else if (start !== "" && end < start) {
    error4.textContent = "End date must be after the start date";
    valid = false;
  }
  if (!valid) return;

  // save first...
  const list = JSON.parse(localStorage.getItem("list")) || [];
  list.push({ task: taskText, description: descText, start: start, end: end });
  localStorage.setItem("list", JSON.stringify(list));

  // ...then go to the list page
  window.location.href = "list.html";
});
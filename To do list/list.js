const list = JSON.parse(localStorage.getItem("list")) || [];
const container = document.getElementById("tasks");

list.forEach(function (item) {

  if (typeof item !== "object") return;   // skip old string entries

  const box = document.createElement("div");
  // ...rest stays the same

  const title = document.createElement("h3");
  title.textContent = item.task;

  const desc = document.createElement("p");
  desc.textContent = item.description;

  const dates = document.createElement("p");
  dates.textContent = item.start + " → " + item.end;

  box.append(title, desc, dates);
  container.appendChild(box);
});
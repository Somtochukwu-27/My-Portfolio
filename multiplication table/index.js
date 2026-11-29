const myInp = document.getElementById("myInp");
const generate = document.getElementById("generate");
const result = document.getElementById("result");

function makeTable() {
    const value = Number(myInp.value);
    result.innerHTML = "";

    if (value === 0) {
        return;
    }

    for (let i = 1; i <= 150; i++) {
        const li = document.createElement("li");
        li.textContent = value + " x " + i + " = " + (value * i);
        result.appendChild(li);
    }
}

// Runs when the button is clicked
generate.onclick = makeTable;

// Runs when Enter is pressed inside the input
myInp.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        makeTable();
    }
});
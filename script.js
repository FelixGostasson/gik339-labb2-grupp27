const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.querySelector("#removeButton");
const output = document.querySelector("#output");

function handleTextInput(event) {
  console.log(event.target);
  if (event.target.id === "content") {
    output.textContent = event.target.value;
  }
}

for (const textfield of textfields) {
  textfield.addEventListener("input", handleTextInput);
}

checkbox.addEventListener("change", function () {
  const colorField = document.getElementById("color");
  const color = colorField.value;
  output.style.backgroundColor = colorField.value;
});

button.addEventListener("click", function () {
  output.remove();
});

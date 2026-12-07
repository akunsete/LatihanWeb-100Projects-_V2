const inputWeight = document.getElementById("inputWeight");
const output = document.getElementById("Output");

inputWeight.addEventListener("input", () => {
    let valueWeight = inputWeight.value;
    let rumus = Math.round(valueWeight * 0.45359);
    output.textContent = rumus;
})
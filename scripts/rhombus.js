function rhombusCalculaltion() {
    // for value d1
    const rhombusValueInput = document.getElementById('rhombus-d1');
    const rhombusValue = rhombusValueInput.value;
    const d1 = parseFloat(rhombusValue);

    // for value d2
    const rhombusValueInputD2 = document.getElementById('rhombus-d2');
    const rhombusValueD2 = rhombusValueInputD2.value;
    const d2 = parseFloat(rhombusValueD2);

    // area calculation formulla
    const area = 0.5 * d1 * d2;

    // set the value of Area in html
    const setArea = document.getElementById('rhombus-area');
    setArea.innerText = area;
}
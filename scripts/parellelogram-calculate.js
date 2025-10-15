function parellelogramCalculate() {
    // Parellelogram Base valu from html
    const parellelogramInput = document.getElementById('parellelogram-base');
    const parellelogramValue = parellelogramInput.value;
    const base = parseFloat(parellelogramValue);

    // Parellelogram Base valu from html
    const parellelogramHeightInput = document.getElementById('parellelogram-height');
    const parellelogramHightValue = parellelogramHeightInput.value;
    const height = parseFloat(parellelogramHightValue);

    // area Calculation
    area = base * height;
    const areaShow = document.getElementById('parellelogram-area');
    areaShow.innerText = area;


}
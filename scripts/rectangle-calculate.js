// connected rectangle
function calculateRectangle() {
    const rectangleWidthText = document.getElementById('Rectangle-width');
    const rectangleWidthValue = rectangleWidthText.value;
    const width = parseFloat(rectangleWidthValue);
    console.log(width);

    // get value for length
    const rectangleLengthText = document.getElementById('Rectangle-length');
    const rectangleLengthValue = rectangleLengthText.value;
    const length = parseFloat(rectangleLengthValue);

    // area Calculation

    const area = width * length;
    const rectangleAreaSpan = document.getElementById('Rectangle-area');
    rectangleAreaSpan.innerText = area;

}
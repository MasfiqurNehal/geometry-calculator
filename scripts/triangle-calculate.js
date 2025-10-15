function calculateTriangle() {
    // get the triangle base value
    const triangleBaseInput = document.getElementById('triangle-base');
    const triangleBaseText = triangleBaseInput.value;
    const base = parseFloat(triangleBaseText);

    // get the triangle hight value
    const triangleHightInput = document.getElementById('triangle-hight');
    const triangleHightText = triangleHightInput.value;
    const hight = parseFloat(triangleHightText);

    // calculate Triangle 
    const area = 0.5 * base * hight;
    console.log('Area of the triangle is: ', area);

    // display triangle area
    const triangleAreaSpan = document.getElementById('triangle-area');
    triangleAreaSpan.innerText = area;

}
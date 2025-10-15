function ellipseCalculation() {
    const majorRadius = getInputValueById('ellipse-major-radius');
    const minoreRadius = getInputValueById('ellipse-minore-radius');

    const area = 3.14 * majorRadius * minoreRadius;

    setInnerTextByID('ellipse-area', area);
}
let counter = 0;

function updateDisplay() {
    document.getElementById("counter").textContent = counter;
}

function tickUp() {
    counter++;
    updateDisplay();
}

function tickDown() {
    counter--;
    updateDisplay();
}

function runForLoop() {
    let result = "";

    for (let i = 0; i <= counter; i++) {
        result += i + " ";
    }

    document.getElementById("forLoopResult").textContent = result;
}

function showOddNumbers() {
    let result = "";

    for (let i = 1; i <= counter; i += 2) {
        result += i + " ";
    }

    document.getElementById("oddNumberResult").textContent = result;
}

function addMultiplesToArray() {
    let arr = [];

    for (let i = counter; i >= 5; i--) {
        if (i % 5 === 0) {
            arr.push(i);
        }
    }

    console.log(arr);
}

function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };

    console.log(car);
}

function loadCar(num) {
    let selectedCar;

    if (num === 1) selectedCar = carObject1;
    if (num === 2) selectedCar = carObject2;
    if (num === 3) selectedCar = carObject3;

    document.getElementById("carType").value = selectedCar.cType;
    document.getElementById("carMPG").value = selectedCar.cMPG;
    document.getElementById("carColor").value = selectedCar.cColor;
}

function changeColor(choice) {
    let paragraph = document.getElementById("styleParagraph");

    if (choice === 1) paragraph.style.color = "red";
    if (choice === 2) paragraph.style.color = "green";
    if (choice === 3) paragraph.style.color = "blue";
}


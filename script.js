function calculateVolume() {
    const radius = parseFloat(document.getElementById("radius").value);
    const result = document.getElementById("result");
    const message = document.getElementById("message");

    if (isNaN(radius) || radius <= 0) {
        result.value = "";
        message.textContent = "Please enter a valid positive radius.";
        return;
    }

    const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    result.value = volume.toFixed(2);
    message.textContent = "Volume calculated successfully!";
}

function clearCalculator() {
    document.getElementById("radius").value = "";
    document.getElementById("result").value = "";
    document.getElementById("message").textContent = "";
}
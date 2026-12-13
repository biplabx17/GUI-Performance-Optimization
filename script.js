const loadingElement = document.getElementById("loading");
const scoreElement = document.getElementById("score");
const resultElement = document.getElementById("result");

const startTime = performance.now();

window.addEventListener("load", function () {
    const loadTime = performance.now() - startTime;

    loadingElement.textContent = loadTime.toFixed(2) + " ms";
    scoreElement.textContent = "Test Completed";
});

document.getElementById("testButton").addEventListener("click", function () {
    const start = performance.now();

    let total = 0;

    for (let i = 0; i < 100000; i++) {
        total += i;
    }

    const end = performance.now();
    const executionTime = (end - start).toFixed(3);

    resultElement.textContent =
        "Test completed! Execution time: " + executionTime + " ms";
});
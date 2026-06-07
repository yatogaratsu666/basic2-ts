const initData: number[] = [];
for (let i = 1; i <= 100; i++) {
    initData.push(i);
}

const results: number[] = [];

for (let i = 0; i < initData.length; i++) {
    let currentNumber = initData[i];
    currentNumber += 2; 

    if (currentNumber % 2 === 0) {
        results.push(currentNumber); 
    }
}
const squareRootResults: number[] = [];
for (let i = 0; i < results.length; i++) {
    const sqrtValue = Math.sqrt(results[i]);
    squareRootResults.push(sqrtValue);
}

for (let i = 0; i < squareRootResults.length; i++) {
    if (squareRootResults[i] > 7) {
        console.log(`число больше 7: ${squareRootResults[i]}`);
    }
}

console.log("Массив initData:", initData);
console.log("Массив results:", results);
console.log("Массив squareRootResults:", squareRootResults);

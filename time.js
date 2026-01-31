function countResponseTimeRegressions(responseTimes) {
    if (responseTimes.length <= 1) return 0;

    let result = 0;
    let sum = responseTimes[0];

    for (let i = 1; i < responseTimes.length; i++) {
        const average = sum / i;

        if (responseTimes[i] > average) {
            result++;
        }

        sum += responseTimes[i];
    }

    return result;
}


// responseTimes = [1, 2, 3, 4, 5, 6, 7, 8];
responseTimes = [100, 200, 150,300]

console.log(countResponseTimeRegressions(responseTimes))
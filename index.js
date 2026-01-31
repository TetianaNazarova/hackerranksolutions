function countResponseTimeRegressions(responseTimes) {
    if (responseTimes.length <= 1) return 0;

    let result = 0;

    responseTimes.reduce((prev, curr, index, array) => {
        let prevResult = prev + curr;

        const average = (prev + curr) / index;

        if (index !== 0 && average < array[index + 1]) {
            result = index + 1;
        }

        return prevResult;
    }, 0)

    return result;

}


responseTimes = [1, 2, 3, 4, 5, 6, 7, 8];
// responseTimes = [100, 200, 150,300]

console.log(countResponseTimeRegressions(responseTimes))

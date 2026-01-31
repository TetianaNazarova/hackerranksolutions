function birthdayCakeCandles(candles) {
    // Write your code here
    const maxSorted = [...candles].sort((b, a) => a - b);

    console.log(maxSorted);

    const max = maxSorted[0];

    const candleQuantity = maxSorted.filter((candle) => candle === max).length;

    console.log(candleQuantity);
    return candleQuantity;
}

const candles = [4, 4, 1, 3];

console.log(birthdayCakeCandles(candles));
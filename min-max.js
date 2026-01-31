function miniMaxSum(arr) {
    // Write your code here
    const minArr = [...arr].sort((a, b) => a - b);
    const maxArr = [...arr].sort((a, b) => b - a);

    console.log('minArr', minArr);
    console.log('maxArr', maxArr);

    minArr.pop();
    maxArr.pop();

    const minSum = minArr.reduce((a, b) => a + b, 0);
    const maxSum = maxArr.reduce((a, b) => a + b, 0);

    console.log('minSum', minSum);
    console.log('maxSum', maxSum);

    console.log(`${minSum} ${maxSum}`);
}

const arr = [1, 3, 5, 7, 9];

console.log(miniMaxSum(arr));
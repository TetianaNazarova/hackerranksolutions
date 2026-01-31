function plusMinus(arr) {
    // Write your code here
    const counter = {
        minus: 0,
        plus: 0,
        zero: 0,
    }
    const length = arr.length;

    arr.forEach(elem => {
        if (elem < 0) {
            counter.minus++;
        } else if (elem === 0) {
            counter.zero++;
        } else {
            counter.plus++
        }
    })
   console.log((counter.plus/length).toFixed(6));
       console.log((counter.minus/length).toFixed(6));
           console.log((counter.zero/length).toFixed(6));
}

const arr = [1,1, 0, -1, -1]

console.log(plusMinus(arr))
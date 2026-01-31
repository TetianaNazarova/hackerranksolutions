function findSmallestMissingPositive(orderNumbers) {
    // Write your code here

    const sortedArray = orderNumbers.sort((a, b) => a - b).filter((el) => el > 0);

    if (sortedArray.length === 0 || sortedArray[0] > 1) return 1;

    for (let i = 0; i < sortedArray.length - 1; i++) {
        if (sortedArray[i + 1] - sortedArray[i] > 1) {
            return sortedArray[i] + 1;
        }
    }

    return sortedArray[sortedArray.length - 1] + 1;
}

// const orderNumbers = [-4, -5, 0, 1,2,3,4,6,7,8,9,10];
const orderNumbers = [3, 4, -1, 1];

console.log(findSmallestMissingPositive(orderNumbers));



//
// function findSmallestMissingPositive(orderNumbers) {
//     // Write your code here
//
//     const sortedArray = orderNumbers.sort((a, b) => a - b);
//
//     let result = 0;
//
//     for (let i = 0; i < sortedArray.length; i++) {
//         if (sortedArray[i] > 0 && (sortedArray[i + 1] - sortedArray[i]) > 1) {
//             result = sortedArray[i] + 1;
//         }
//     }
//
//     return result;
// }
//
// const orderNumbers = [1,2,3,4,6,7,8,9,10];
// // const orderNumbers = [3, 4, -1, 1];
//
// console.log(findSmallestMissingPositive(orderNumbers));
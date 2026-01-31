function isNonTrivialRotation(s1, s2) {
    // Write your code here
    if (s1 === s2) return 0;

    if (s1.length !== s2.length) return 0;

    const doubled = s1 + s1;
    if (doubled.includes(s2)) return 1;
}

console.log(isNonTrivialRotation('abcde', 'cdeab'))








// function isNonTrivialRotation(s1, s2) {
//     // Write your code here
//     let result = 0;
//
//     const reversed = s2.split('').reverse().join('');
//     if (s1 !== s2) {
//         for (let i = 0; i <= s1.length - 1; i++) {
//             const head = s1.split('').splice(i).join('');
//             const tail = s1.split(head).join('');
//             const totalString = head + tail;
//
//             if (totalString === s2) {
//                 result = 1
//             }
//         }
//     }
//     return result;
// }
//
// console.log(isNonTrivialRotation('abcde', 'cdeab'))
//
//


// function isNonTrivialRotation(s1, s2) {
//     // Write your code here
//     if (s1.length !== s2.length) return 0;
//
//     let result = 0;
//
//     const reversed = s2.split('').reverse().join('');
//     if (s1 !== reversed) {
//         for (let i = 0; i <= s1.length - 1; i++) {
//             const head = s1.split('').splice(i).join('');
//             const tail = s1.split(head).join('');
//             console.log('head', head);
//             console.log('tail', tail);
//             const totalString = head + tail;
//             console.log('totalString', totalString);
//
//             if (totalString === s2) {
//                 result = 1
//             }
//
//         }
//
//     }
//
//     return result;
// }
//
// console.log(isNonTrivialRotation('abcde', 'cdeab'))
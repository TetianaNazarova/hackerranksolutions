// function staircase(n) {
//     // Write your code here
//     for (let i = 1; i <= n; i++) {
//        const hashes = '# '.repeat(i);
//        const spaces = ' '.repeat(n - i);
//        console.log(hashes + spaces);
//     }
// }
function staircase(n) {
    for (let i = 1; i <= n; i++) {
       let line = '';

       for (let j = 0; j < n - i; j++) {
           line += ' ';
       }

       for (let k = 0; k < i; k++) {
           line += '#';
       }

       console.log(line);
    }

}
console.log(staircase(6))
function areBracketsProperlyMatched(code_snippet) {
    // Write your code here
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{',
    };

    const stack = [];

    for (let code of code_snippet) {
        if (code === '(' || code === '[' || code === '{') {
            stack.push(code);
        } else if (code === ')' || code === ']' || code === '}') {

            if (stack.length === 0) return false;

            const lastBracket = stack.pop();

            if (lastBracket !== brackets[code]) {
                return false;
            }
        }
    }

    return stack.length === 0;

}

// const code_snippet = 'All brackets are properly matched: \'(\' with \')\', \'[\' with \']\', and \'{\' with \'}\'. No mismatches or improper nesting.';
const code_snippet = 'if (a[0] > b[1]) {  doSomething(); }';

console.log(areBracketsProperlyMatched(code_snippet));
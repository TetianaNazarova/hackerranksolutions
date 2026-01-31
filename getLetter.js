function getLetter(s) {
    let letter;
    // Write your code here
    switch(true) {
        case ['a', 'e', 'i', 'o', 'u'].includes(s[0]):
            console.log('AAAA')
            return "A";
        case ['b', 'c', 'd', 'f', 'g'].includes(s[0]):
            return "B";
        case ['h', 'j', 'k', 'l', 'm'].includes(s[0]):
           return  "C";
        case ['n', 'p', 'q', 'r', 's', 't', 'u', 'w', 'x', 'y', 'z'].includes(s[0]):
            return "D";
        default:
            return "H";
    }
}

console.log(getLetter('adfgt'));
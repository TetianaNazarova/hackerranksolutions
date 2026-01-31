function isAlphabeticPalindrome(code) {
    // Write your code here
    const regex = /[^a-zA-Z]/g;
    const clearedString = code.replace(regex, '').toLowerCase();
    const reversedString = clearedString.split('').reverse().join('');

    return clearedString === reversedString;
}


console.log(isAlphabeticPalindrome('A1b2B!a'))
function timeConversion(s) {
    // Write your code here
    const timeDefinition = s.slice(-2);
    const timeArr = s.split(':');
    console.log('timeArr', timeArr);

    console.log('timeDefinition', timeDefinition);

    let result = '';
    let hours = +timeArr[0]
    const minutes = timeArr[1];
    const seconds = timeArr[2].slice(0, 2);
    console.log('seconds', seconds);

    if (timeDefinition === 'AM') {
        if (hours === 12) {
            hours = +timeArr[0] - 12;
        }

        result = `${hours < 12 ? '0' : ''}${hours}:${minutes}:${seconds}`;
    } else {
        if (hours < 12) {
            hours = +timeArr[0] + 12;
        }

        result = `${hours}:${minutes}:${seconds}`;
    }

    console.log(result);
    return result;
}

console.log(timeConversion('07:04:45PM'))
console.log(timeConversion('07:04:45AM'))
console.log(timeConversion('12:01:45PM'))
console.log(timeConversion('12:01:45AM'))
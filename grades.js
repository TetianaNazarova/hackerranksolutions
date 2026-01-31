function gradingStudents(grades) {
    // Write your code here
    const resultGrades = [];

    grades.forEach((grade) => {

        if (grade < 38) {
            resultGrades.push(grade);
            return;
        }
        const round = Math.ceil(grade / 5) * 5;
        console.log('round', round);

        if ((round - grade) < 3) {
            resultGrades.push(round);
        }  else {
            resultGrades.push(grade);
        }

    });

    return resultGrades;
}

const grades = [73, 67, 38, 33];

console.log(gradingStudents(grades));
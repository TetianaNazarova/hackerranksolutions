function maximizeNonOverlappingMeetings(meetings) {
    // Write your code here
    if (meetings.length === 0) return 0;

    let count = 0;
    let lastEndTime = -1;

    const sortedMeetings = meetings.sort((a, b) => a[1] - b[1]);
    console.log(sortedMeetings);

    sortedMeetings.forEach((meeting) => {
        const startTime = meeting[0];
        const endTime = meeting[1];

        if (startTime >= lastEndTime) {
            count++;
            lastEndTime = endTime;
        }
    });

    return count;
}


const meetings = [[1, 2], [2, 3], [3, 4], [1, 3]];

console.log(maximizeNonOverlappingMeetings(meetings));
function getCount(objects) {
    let result = 0;
    objects.map((obj, idx) => {
        if (obj.x === obj.y) result = idx;
    });
    return result;
}

console.log(getCount([
    {
        x: 1,
        y: 2,
    },
    {
        x: 2,
        y: 5,
    },
    {
        x: 2,
        y: 2,
    }
]));
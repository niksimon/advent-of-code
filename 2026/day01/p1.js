const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const ids = {};

for(const id of data) {
    ids[id] = (ids[id] || 0) + 1;
}

const idsArray = Object.entries(ids).sort((a, b) => b[1] - a[1]);

console.log(idsArray[0][0] * idsArray[1][0] * idsArray[2][0]);
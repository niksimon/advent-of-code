const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const ids = {};

for(const id of data) {
    ids[id] = (ids[id] || 0) + 1;
}

const idsArray = [];
for(const key in ids) {
    idsArray.push([key, ids[key]]);
}

idsArray.sort((a, b) => a[1] - b[1]);

console.log(idsArray[0][0] * idsArray[1][0] * idsArray[2][0]);
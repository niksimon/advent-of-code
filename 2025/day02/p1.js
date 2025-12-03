const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const ranges = data[0].split(',').map(e => e.split('-').map(e => +e));
let res = 0;

for(let [l, r] of ranges) {
    for(let i = l; i <= r; i++) {
        const s = i.toString();

        if(s.length % 2 !== 0) continue;

        const half = s.length / 2;
        if(s.substring(0, half) === s.substring(half)) {
            res += i;
        }
    }
}

console.log(res);
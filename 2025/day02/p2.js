const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const ranges = data[0].split(',').map(e => e.split('-').map(e => +e));
let res = 0;
const visited = new Set();

for(let [l, r] of ranges) {
    for(let i = l; i <= r; i++) {
        const s = i.toString();
        
        for(let p = 1; p <= s.length / 2; p++) {
            if(s.length % p != 0) {
                continue;
            }

            const pattern = s.substring(0, p);
            const repeats = s.length / p;

            if(pattern.repeat(repeats) == s) {
                res += i;
                break;
            }
        }
    }
}

console.log(res);
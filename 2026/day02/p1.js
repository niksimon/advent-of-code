const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const program = data[0];
const pattern = "roygbv";
let pos = 0;

for(const color of program) {
    pos++;
    while(pattern[pos % 6] !== color) {
        pos++;
    }
}

console.log(pos);
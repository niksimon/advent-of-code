const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const program = data[0];
const pattern = "roygbv";

const count = {'r': 0, 'o': 0, 'y': 0, 'g': 0, 'b': 0, 'v': 0};

for(const color of program) {
    count[color]++;
}

let newProgram = '';

for(const color of 'rvbgyo') {
    if(count[color] == 0) continue;
    newProgram += color.repeat(count[color]);
}

let pos = 0;

for(const color of newProgram) {
    pos++;
    while(pattern[pos % 6] !== color) {
        pos++;
    }
}

console.log(pos);
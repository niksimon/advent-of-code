const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

let res = 0;
let dial = 50;

for(const line of data) {
    const dir = line[0];
    const num = +line.substring(1) % 100;

    if(dir == 'L') {
        if(num > dial) {
            dial = 100 - (num - dial);
        }
        else {
            dial -= num;
        }
    }
    else {
        if(dial + num > 99) {
            dial = (dial + num) - 100;
        }
        else {
            dial += num;
        }
    }

    if(dial == 0) {
        res++;
    }
}

console.log(res);
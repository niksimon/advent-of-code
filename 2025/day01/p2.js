const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

let res = 0;
let dial = 50;

for(const line of data) {
    const dir = line[0];
    const num = +line.substring(1);

    for(let i = 0; i < num; i++) {
        if(dir == 'L') {
            dial--;

            if(dial == 0) {
                res++;
            }

            if(dial < 0) {
                dial = 99;
            }
        }
        else {
            dial++;
            if(dial > 99) {
                dial = 0;
                res++;
            }
        }
    }
}

console.log(res);
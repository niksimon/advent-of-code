const fs = require('fs');
const line = fs.readFileSync('./input.txt', 'utf-8').split('\r\n').join('');

let res = 0;

for(let i = 1; i <= line.length; i++) {
    let seq = [...line.slice(0, i)];
    let isOk = true;

    loop: for(let j = seq.length; j < line.length; j += seq.length) {
        for(let k = 0; k < seq.length; k++) {
            if(j + k < line.length && seq[k] != '?' && line[j + k] != '?' && seq[k] != line[j + k]) {
                isOk = false;
                break loop;
            }
            
            if(seq[k] == '?' && line[j + k] != '?') {
                seq[k] = line[j + k];
            }
        }
    }

    if(isOk) {
        res = i;
        break;
    }
}

console.log(res);
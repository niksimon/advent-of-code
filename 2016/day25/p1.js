const fs = require('fs');
const input = fs.readFileSync(`./input.txt`, 'utf-8').split("\r\n");

const toggleMap = {'inc': 'dec', 'dec': 'inc', 'jnz': 'cpy', 'cpy': 'jnz', 'tgl': 'inc'};

for(let n = 1; n < 1000; n++) {  
    const registers = {a: n, b: 0, c: 0, d: 0};
    let i = 0;
    let nextSignal = 0;
    let output = '';

    let c = 0;

    while(i < input.length) {
        const s = input[i].split(' ');
        if(s[0] === 'tgl') {
            const toggleIdx = i + (registers[s[1]] ?? s[1]);
            if(toggleIdx >= 0 && toggleIdx < input.length) {
                const next = input[toggleIdx].split(' ')[0];
                input[toggleIdx] = toggleMap[next] + input[toggleIdx].substring(3);
            }
        }
        else if(s[0] === 'cpy' && registers[s[2]] !== undefined) {
            registers[s[2]] = +(registers[s[1]] ?? s[1]);
        }
        else if(s[0] === 'inc' && registers[s[1]] !== undefined) {
            registers[s[1]]++;
        }
        else if(s[0] === 'dec' && registers[s[1]] !== undefined) {
            registers[s[1]]--;
        }
        else if(s[0] === 'jnz' && (registers[s[1]] ?? s[1]) != 0) {
            i += +(registers[s[2]] ?? s[2]);
            continue;
        }
        else if(s[0] === 'out') {
            if((registers[s[1]] ?? s[1]) != nextSignal) {
                break;
            }
            output += nextSignal;
            nextSignal = nextSignal == 1 ? 0 : 1;
        }

        i++;
        c++;

        if(c > 100 && output.length < 4) {
            continue;
        }
        if(c > 100 && output.length > 50) {
            console.log(n);
            console.log(output);
            return;
        }
    }
}

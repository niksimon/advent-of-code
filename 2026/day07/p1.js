const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

let found = 0;
const map = {};

while(!map['SHOVEL']) {
    for(const line of data) {
        const spl = line.split(' ');
        const loc = spl[0];

        if(map[loc]) continue;

        if(spl[2] == 'at') {
            const [x, y] = spl[3].split(',').map(n => +n);
            map[loc] = {x, y};
        }
        else if(spl[2] == 'between') {
            const [l1, l2] = [spl[3], spl[5]];
            if(!map[l1] || !map[l2]) continue;

            map[loc] = {x: (map[l1].x + map[l2].x) / 2, y: (map[l1].y + map[l2].y) / 2};
        }
        else {
            const from = spl[4];
            if(!map[from]) continue;

            const [dx, dy] = spl[2].split(',').map(n => +n);
            map[loc] = {x: map[from].x + dx, y: map[from].y + dy};
        }

        console.log(loc, map[loc]);
        found++;
    }
}

console.log(map['SHOVEL']);
console.log(`${map['SHOVEL'].x},${map['SHOVEL'].y}`);
const fs = require('fs');
const input = fs.readFileSync(`./input.txt`, 'utf-8').split("\r\n");

let n = 0;
const positions = [];
const nums = '1234567890';

for(let i = 0; i < input.length; i++) {
    for(let j = 0; j < input[0].length; j++) {
        if(nums.includes(input[i][j])) {
            positions[+input[i][j]] = [i, j];
            n++;
        }
    }
}

const distances = {};

for(let i = 0; i < n; i++) {
    distances[i] = new Array(n).fill(0);
}

for(let i = 0; i < n; i++) {
    const queue = [[...positions[i], 1]]; // pos, steps
    const visited = new Set();
    visited.add(`${positions[i][0]},${positions[i][1]}`);

    while(queue.length > 0) {
        const current = queue.shift();
    
        for(const dir of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const [ni, nj] = [current[0] + dir[0], current[1] + dir[1]];

            if(ni >= 0 && ni < input.length && nj >= 0 && nj < input[0].length && !visited.has(`${ni},${nj}`) && input[ni][nj] !== '#') {
                if(nums.includes(input[ni][nj])) {
                    distances[i][+input[ni][nj]] = current[2];
                }
                queue.push([ni, nj, current[2] + 1]);
                visited.add(`${ni},${nj}`);
            }
        }
    }
}

const queue = [[0, 0, new Set()]]; // location, steps, visited
queue[0][2].add(0);

let result = Number.MAX_SAFE_INTEGER;

while(queue.length > 0) {
    const current = queue.shift();

    if(current[2].size === n) {
        result = Math.min(result, current[1] + distances[current[0]][0]);
        continue;
    }

    for(let i = 0; i < n; i++) {
        if(!current[2].has(i)) {
            const steps = current[1] + distances[current[0]][i];
            const visited = new Set(current[2]);
            visited.add(i);
            queue.push([i, steps, visited]);
        }
    }
}

console.log(result);
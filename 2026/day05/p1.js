const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const buttons = data[0].split(' ').map(b => b.substring(1, b.length - 1));
const queue = buttons.map(b => [b, 0, 0]); // button, current sum, steps
const nums = new Set();
let sum = 0;


while(queue.length > 0) {
    const [btn, num, steps] = queue.shift();

    if(!nums.has(num)) {
        nums.add(num);
        console.log(btn, num, steps);
        sum += num;
    }

    if(steps < 3) {
        let newNum = 0;
        let numString = `${num}`;

        if(btn.startsWith('*')) {
            newNum = num * Number(btn.substring(1));
        }
        else if(btn.startsWith('/')) {
            newNum = Math.floor(num / Number(btn.substring(1)));
        }
        else if(btn.includes('->')) {
            const [from, to] = btn.split('->');
            newNum = Number(numString.replaceAll(from, to));
        }
        else if(btn == 'oct') {
            newNum = Number(num.toString(8));
        }
        else if(btn == 'bksp') {
            if(num != 0) {
                if(numString.length == 1) {
                    newNum = 0;
                }
                else {
                    newNum = Number(numString.substring(0, numString.length - 1));
                }
            }
        }
        else {
            newNum = Number(`${num}${btn}`);
        }

        for(const b of buttons) {
            queue.push([b, newNum, steps + 1]);
        }
    }
}

console.log(sum);
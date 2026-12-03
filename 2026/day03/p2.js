const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8').split('\r\n');

const width = data[0].length;
const height = data.length;
let squares = 0;

for(let i = 0; i < height; i++) {
    for(let j = 0; j < width; j++) {
        if(data[i][j] === '#') {
            const pos = [i,j];

            while(pos[1] < width) {
                pos[1]++;

                if(data[pos[0]][pos[1]] == '#') { // check horizontal
                    const squareWidth = pos[1] - j;

                    if(data[i + squareWidth]?.[j] == '#' && data[i + squareWidth]?.[pos[1]] == '#') {
                        squares++;
                    }
                }

                let y = i + 1; // check vertical

                while(y < height) {
                    if(data[y][pos[1]] == '#') {
                        const h = pos[1] - j;
                        const v = y - i;
                        if(data[y + h]?.[pos[1] - v] == '#' && data[i + h]?.[j - v] == '#') {
                            squares++;
                        }
                    }

                    y++;
                }
            }
            
        }
    }
}

console.log(squares);
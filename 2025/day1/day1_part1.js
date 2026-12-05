const fs = require('node:fs');
const readline = require('readline');

const testing = false;

const file = readline.createInterface({
  input: fs.createReadStream(testing ? 'day1_test.txt' : 'day1_input.txt'),
  output: process.stdout,
  terminal: false,
});

/*
  safe with a dial, values 0 - 99; wraps around 99 -> 0
  given set of instructions with direction + distance of rotation - L23,R45,etc
  move to right = increase dial value, move left = decrease
  find number of times where dial is at 0 after the given move
*/

// dial starts at 50
var dialAt = 50,
  count = 0;

// store all instructions
file.on('line', (line) => {
  var direction = line.at(0);

  var distance = Number(line.substring(1));

  // move dial
  dialAt = (direction == 'R' ? dialAt + distance : dialAt - distance) % 100;

  if (dialAt == 0) ++count;
});

file.on('close', () => {
  console.log(count);
});

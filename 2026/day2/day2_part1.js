const fs = require('node:fs');
const readline = require('readline');

const file = readline.createInterface({
  input: fs.createReadStream('input.txt'),
  output: process.stdout,
  terminal: false,
});

// series of stations roygbvroygbv...
// given instructions of stations, find distance travelled

const WAYPOINTS = 'roygbv';

var input = ''

file.on('line', (line) => {
  input = line;
});

file.on('close', () => {
  // process input

  var curPos = 'r';
  var distance = 0;

  for (var move of input) {
    
    var curIndex = WAYPOINTS.indexOf(curPos);
    var moveIndex = WAYPOINTS.indexOf(move);

    // check distance between cur and move
    // if move is in place or backwards, move to next block of waypoints
    var moveDistance = moveIndex - curIndex;
    if (moveDistance <= 0) moveDistance += WAYPOINTS.length;

    distance += moveDistance;
    curPos = move;
  }

  console.log(distance);
});
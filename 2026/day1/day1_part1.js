const fs = require('node:fs');
const readline = require('readline');

const file = readline.createInterface({
  input: fs.createReadStream('day1_input.txt'),
  output: process.stdout,
  terminal: false,
});

var idCounts = new Map();

// read in all IDs, create a map to the count of each unique ID

file.on('line', (line) => {
  var id = parseInt(line);
  if (idCounts.has(id)) {
    idCounts.get(id).count++;
  } else {
    idCounts.set(id, { count: 1 });
  }
});

file.on('close', () => {
  // create array of IDs sorted by frequency
  var idsByFrequency = Array.from(idCounts)
    .sort((a, b) => b[1].count - a[1].count)
    .map((a) => a[0]);

  // multiply first 3 most common IDs
  console.log(multiplyArray(idsByFrequency.slice(0, 3)));

  // multiply least 3 most common IDs
  console.log(multiplyArray(idsByFrequency.slice(-3)));
});

function multiplyArray(arr) {
  return arr.reduce((total, i) => i * total, 1);
}

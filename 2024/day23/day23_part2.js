const { dir } = require('node:console');
const fs = require('node:fs');
const { truncate } = require('node:fs/promises');
const readline = require('readline');

const file = readline.createInterface({
  input: fs.createReadStream('day23_input.txt'),
  output: process.stdout,
  terminal: false,
});

// NOTE - adjacency list is very sparse; ~500 unique pcs, each has 13 other connections

// read in connections; will be in format 'ab-bc'
// pcs will be connected to themselves
var connections = new Map();
file.on('line', (line) => {
  var [pc1, pc2] = line.split('-');

  // add each to the other's connected set
  // if not in map, create entry with set of itself
  if (!connections.has(pc1)) connections.set(pc1, new Set([pc1]));
  if (!connections.has(pc2)) connections.set(pc2, new Set([pc2]));

  // add to each set
  connections.get(pc1).push(pc2);
  connections.get(pc2).push(pc1);
});

// process connections
// want to find largest group of pcs that all connect to each other
file.on('close', () => {
  // track the largest group found so far
  var largest = new Set();

  // loop over each pc
  for (var [pc, connected] of connections.entries()) {
    // ????????
  }

  // output is the largest group, sorted alphabetically, joined by commas
  var output = Array.from(largest);
  console.log(output.toSorted().join());
});

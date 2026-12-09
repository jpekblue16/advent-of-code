const fs = require('node:fs');
const readline = require('readline');

const file = readline.createInterface({
  input: fs.createReadStream('input.txt'),
  output: process.stdout,
  terminal: false,
});

/*
  on a given grid, find all instances of a square with trees at each corner
  i.e.
  #..#
  ....
  ....
  #..#

  in each line, use each pair of filled spaces to form a square and check if both other corners are filled in
*/

// each item is a set of which positions in that row have trees
var grid = [];

file.on('line', (line) => {
  // for each line, add positions that have trees
  // trees will be added in order within the row
  treePositions = new Set();
  for (var i in line) {
    if (line[i] == '#') treePositions.add(parseInt(i));
  }
  grid.push(treePositions);
});

file.on('close', () => {
  var squaresFound = 0;

  // in each row, check each pair of tree positions
  for (var rowIndex = 0; rowIndex < grid.length - 1; ++rowIndex) {
    var curRow = Array.from(grid[rowIndex]);

    for (var i = 0; i < curRow.length - 1; ++i) {
      for (var j = i + 1; j < curRow.length; ++j) {
        // get length of side created by tree pair
        var sideLength = curRow[j] - curRow[i] + 1;

        // if square would go off the grid, move i to next tree
        if (sideLength > grid.length - rowIndex) {
          break;
        }

        // otherwise check other corners
        var otherSideRow = grid[rowIndex + sideLength - 1];

        // if the other row has trees at both of the curRow positions, square is found
        if (otherSideRow.has(curRow[i]) && otherSideRow.has(curRow[j])) {
          squaresFound++;
        }
      }
    }
  }

  console.log(squaresFound);
});

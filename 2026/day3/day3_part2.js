const fs = require('node:fs');
const readline = require('readline');

const file = readline.createInterface({
  input: fs.createReadStream('input.txt'),
  output: process.stdout,
  terminal: false,
});

/*
  on a given grid, find all instances of a square with "trees" at each corner
  i.e.
  #..#
  ....
  ....
  #..#

  in each line, use each pair of filled spaces to form a square and check if both other corners are filled in
*/

// for points (Ax, Ay) + (Bx, By) you can infer points (Cx, Cy) + (Dx, Dy)
// Cx = Bx - (By - Ay); Cy = By + (Bx - Ax)
// Dx = Ax - (By - Ay); Dy = Ay + (Bx - Ax)
function getOtherCorners(cornerA, cornerB) {
  var xDiff = cornerB[0] - cornerA[0];
  var yDiff = cornerB[1] - cornerA[1];

  var cornerC = [
    cornerB[0] - yDiff,
    cornerB[1] + xDiff
  ]

  var cornerD = [
    cornerA[0] - yDiff,
    cornerA[1] + xDiff
  ]

  return [cornerC, cornerD];

}

// return true if the given position has a tree
function isTree(pos) {
  // if outside grid, return false
  if (pos[0] < 0 || pos[1] < 0 || pos[0] >= grid.length || pos[1] >= grid.length) return false;

  return grid[pos[1]].has(pos[0]);
}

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

  // in each row, check each tree position
  for (var rowIndex = 0; rowIndex < grid.length - 1; ++rowIndex) {
    var curRow = Array.from(grid[rowIndex]);

    for (var curTree of curRow) {
      // for each tree, find any potential 2nd corner
      // start at same or later row, end if search row is more than halfway to bottom of grid from rowIndex
      // column at least 1 to the right
      for (var searchIndex = rowIndex; searchIndex < grid.length - 1; ++searchIndex) {
        var searchRow = Array.from(grid[searchIndex]);
        // if another corner is found, calculate the other 2 corners and check if trees are there
        for (var searchTree of searchRow) {
          // if the tree position is greater than the current tree
          if (searchTree > curTree) {
            // position A: curRow[i], rowIndex
            // position B: tree, searchRow
            // find potential square defined by corners A and B
            var [cornerC, cornerD] = getOtherCorners([curTree, rowIndex],[searchTree, searchIndex]);

            // if both other corners are trees, square is found
            if (isTree(cornerC) && isTree(cornerD)) {
              squaresFound++;
            }

            // keep searching using same starting tree
          }
        }
      }
    }

      
  }

  console.log(squaresFound);
});

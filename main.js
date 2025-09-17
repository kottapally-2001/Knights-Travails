const moves = [
  [2, 1], [1, 2], [-1, 2], [-2, 1],
  [-2, -1], [-1, -2], [1, -2], [2, -1]
];

function knightMoves(start, end) {
  const moves = [
    [2, 1], [1, 2], [-1, 2], [-2, 1],
    [-2, -1], [-1, -2], [1, -2], [2, -1]
  ];
  
  const isValid = (x, y) => (x >= 0 && x < 8 && y >= 0 && y < 8);

  let queue = [[start]];
  let visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    let path = queue.shift();
    let [x, y] = path[path.length - 1]; 

    if (x === end[0] && y === end[1]) {
      console.log(`You made in ${path.length - 1} moves! Your path:`);
      path.forEach(pos => console.log(pos));
      return path;
    }

    for (let [dx, dy] of moves) {
      let nx = x + dx, ny = y + dy;
      if (isValid(nx, ny) && !visited.has([nx, ny].toString())) {
        visited.add([nx, ny].toString());
        queue.push([...path, [nx, ny]]);
      }
    }
  }
}

knightMoves([0,0], [1,2]);
knightMoves([0,0], [3,3]); 
knightMoves([3,3], [0,0]);
knightMoves([0,0], [7,7]);


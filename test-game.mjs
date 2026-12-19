import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Exercise the exact solver and generator shipped in the offline HTML.
const source = readFileSync('carry-one.html', 'utf8').split('<script>')[1].split('</script>')[0];
new Function(source); // Check the entire script for syntax errors.
const logic = source.slice(source.indexOf('const levels='), source.indexOf('const $='));
const generator = source.slice(source.indexOf('function viennaDay'), source.indexOf('const isDaily='));
const {levels, neighbors, solver, collapse, dailyBoard, viennaDay} =
  runInNewContext(logic + generator + '({levels, neighbors, solver, collapse, dailyBoard, viennaDay})');

function check([digits, star]) {
  let board = Array.from(digits, Number);
  const adj = neighbors(Math.sqrt(board.length));
  const route = solver(adj, star).solve(board);
  assert.ok(route?.length, 'Unsolvable board ' + digits);
  for (const path of route) {
    assert.equal(new Set(path).size, path.length);
    assert.ok(path.every((i,k) => board[i] && (!k || adj[path[k-1]].includes(i))));
    assert.equal(path.reduce((s,i) => s+board[i],0),10);
    board = collapse(board,path);
  }
  assert.deepEqual(Array.from(board).filter(Boolean),[1]);
  if (star >= 0) assert.equal(board[star],1);
}
assert.equal(levels.length,48);
levels.forEach(check);
const start = Date.parse(viennaDay() + 'T00:00:00Z');
const boards = new Set();
for(let offset=0;offset<60;offset++) {
  const day = new Date(start + offset*86400000).toISOString().slice(0,10);
  const puzzle = dailyBoard(day);
  assert.deepEqual(puzzle,dailyBoard(day));
  check(puzzle);
  boards.add(puzzle[0]);
}
assert.equal(boards.size,60);
console.log('Verified all 48 original puzzles and 60 daily boards.');

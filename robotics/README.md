# Warehouse robot route planner

[Download planner.html](https://raw.githubusercontent.com/suneel114/suneel114/main/robotics/planner.html) and open the saved file in a browser. If the browser displays source code, use **Save as** with the filename **planner.html**. No installation or internet connection is needed once saved.

## Try three layouts

1. The initial shelves force a 31-step detour. The robot starts at S and finishes at G.
2. Select **Clear shelves**. The direct route takes 13 steps. Add a shelf immediately to the right of S to make it 15.
3. Add shelves immediately above and below S. The planner reports that the robot is trapped. Select **Reset** to restore the original warehouse.

Use **Move start** or **Move goal** to change an endpoint. Placing an endpoint on a shelf clears that cell.

## How the planner works

The warehouse is a 14 × 9 grid. A* prioritises the steps already taken plus the Manhattan distance to the goal. Every move costs one step and follows a row or column, so this distance never overestimates the remaining cost. The planner tracks each cell’s predecessor to reconstruct a shortest path.

The simulation treats the robot as a point. A physical robot would need clearance around shelves, turning constraints, localisation and live obstacle sensing.

## Check the algorithm

Run `node test.cjs` with Node.js 18 or newer from this folder. The test exercises the controls with a simulated page and compares route lengths with breadth-first search on 150 deterministic maps. It also checks endpoints, legal moves and blocked cells.

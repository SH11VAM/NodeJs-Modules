const modules = require('./moduleTimeRanges')
const ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold = 6;

console.log(modules.mergeTimeRanges(ranges, threshold));

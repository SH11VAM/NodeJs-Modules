/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges)) {
    throw new TypeError("ranges must be an array of [start, end] pairs");
  }

  const cleaned = ranges
    .map((pair) => {
      if (!Array.isArray(pair) || pair.length < 2) return null;
      const s = Number(pair[0]);
      const e = Number(pair[1]);
      if (!Number.isFinite(s) || !Number.isFinite(e)) return null;
      return [s, e];
    })
    .filter(Boolean);

  const valid = cleaned;

  if (valid.length === 0) return [];

  //sorted the valid array
  valid.sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));

  // main merging logic
  
  const result = [];
  let [curStart, curEnd] = valid[0];

  for (let i = 1; i < valid.length; i++) {
    const [nextStart, nextEnd] = valid[i];
    const gap = nextStart - curEnd;

    // merge if they overlap/touch OR gap < threshold
    if (nextStart <= curEnd || gap < threshold) {
      curEnd = Math.max(curEnd, nextEnd);
    } else {
      result.push([curStart, curEnd]);
      curStart = nextStart;
      curEnd = nextEnd;
    }
  }

  result.push([curStart, curEnd]);
  return result;
};

module.exports = {
  mergeTimeRanges,
};

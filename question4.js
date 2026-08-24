// Part A
function mergeIntervals(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);
    const result = [];
    for (const interval of intervals) {
        const start = interval[0];
        const end = interval[1];
        if (result.length === 0 || start > result[result.length - 1][1]) {
            result.push([start, end]);
        } 
        else {
            result[result.length - 1][1] = Math.max(
                result[result.length - 1][1],
                end
            );
        }
    }
    return result;
}
const intervals = [[1, 3],[2, 6],[8, 10],[15, 18]];
console.log(mergeIntervals(intervals));

// Part B (Design + JS Object Fundamentals): Model a Meeting Room Scheduler using a
// JavaScript class. Requirements:
// • class Meeting { constructor(title, start, end) {...} } – practice the new keyword and
// constructor property assignment.
// • Add an instance method overlaps(otherMeeting) that uses this to compare against another
// meeting.
// • Add a static method Meeting.fromArray([title, start, end]) that acts as a factory (returns new
// Meeting(...)).
// • Explain: when you call meeting.overlaps(other), what does this refer to inside overlaps?
// What would this be if you did const fn = meeting.overlaps; fn(other); instead? Why?


class Meeting {
  constructor(title, start, end) {
    this.title = title;
    this.start = start;
    this.end = end;
  }

  overlaps(other) {
    return this.start < other.end && other.start < this.end;
  }

  static fromArray([title, start, end]) {
    return new Meeting(title, start, end);
  }
}
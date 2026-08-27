//part a
function subarraySum(nums, k) {
    const map = new Map();
    map.set(0, 1);
    let prefixSum = 0;
    let count = 0;
    for (const num of nums) {
        prefixSum += num;
        const needed = prefixSum - k;
        if (map.has(needed)) {
            count += map.get(needed);
        }
        map.set(prefixSum, (map.get(prefixSum) || 0) + 1);
    }
    return count;
}
console.log(subarraySum([1, 1, 1], 2)); 

//part b
function parseLogs(logs) {
    const userMap = new Map();
    for (const line of logs) {
        const parts = line.split(" ");
        let user;
        let action;
        for (const part of parts) {
            if (part.startsWith("user=")) {
                user = part.substring(5);
            }
            if (part.startsWith("action=")) {
                action = part.substring(7);
            }
        }
        if (!user || !action) {
            console.log("Skipping malformed line:", line);
            continue;
        }
        if (!userMap.has(user)) {
            userMap.set(user, []);
        }
        userMap.get(user).push(action);
    }
    return userMap;
}
const logs = [
    "2024-01-01T10:00 user=alice action=login",
    "2024-01-01T10:05 user=bob action=purchase item=shoes",
    "wrong log"
];
console.log(parseLogs(logs));
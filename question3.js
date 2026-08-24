// Part A
function maxSubArray(nums) {
    let sum = 0;
    let max = nums[0];
    for(let i = 0 ; i< nums.length ; i++){
        sum+=nums[i];
        if(sum>max){
            max = sum;
        }
        if(sum<0){
            sum=0;
        }
    }
    return max;
}
const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
console.log(maxSubArray(nums));

//Part B
function longSubstring(s){
    const set = new Set();
    let i = 0;
    let j = 0;
    let max = 0;
    while(j < s.length){
        while(set.has(s[j])){
            set.delete(s[i]);
            i++;
        }
        set.add(s[j]);
        max = Math.max(max , j-i+1);
        j++;
    }
    return max;
}
const s = "abcabcbb";
console.log(longSubstring(s));
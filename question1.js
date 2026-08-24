function twoSum(nums,target){
    const map = new Map();
    for(let i = 0; i < nums.length ; i++){
        const component = target-nums[i];
        if(map.has(component)){
            return [map.get(component),i];
        }
        map.set(nums[i],i);
    }
    return [];
}
const num = [2,7,11,15];
const target = 9;
console.log(twoSum(num,target));
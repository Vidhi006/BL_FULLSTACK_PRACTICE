//Part A

function reverse(str){
    const words = str.trim().split(/\s+/);
    let left = 0;
    let right = words.length-1;
    while(left<right){
        const temp = words[left];
        words[left] = words[right];
        words[right] = temp;
        left++;
        right--;
    }
    return words.join(' ');
}
const sentence = "the sky is blue";
console.log(reverse(sentence));

//Part B
function rotate(num,k){
    const n = num.length;
    k=k%n;
    function reverse(l , r){
        const temp = num[l];
        num[l] = num[r];
        num[r] = temp;
        l++;
        r--;
    }
    reverse(0,n-1);
    reverse(0,k-1);
    reverse(k,n-1);
}

const num = [1,2,3,4,5,6,7];
rotate(num , 3);
console.log(num);

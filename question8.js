//Q8
const obj = {
    value: 42,

    getValue: function () {
        return this.value;
    },
    getValueArrow: () => {
        return this.value;
    },
    delayedGetValue: function () {
        setTimeout(() => {
            console.log(this.value);
        }, 100);
    }
};
console.log(obj.getValue());
console.log(obj.getValueArrow());
obj.delayedGetValue();

/*
Output:
42
undefined
42
*/
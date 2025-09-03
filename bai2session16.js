function minOfArray(array){
    if(!Array.isArray(array)){
        alert(`dữ liệu không hợp lệ.`);
        return;
    }
    if(array.length===0){
        alert(`mảng không có phần tử.`);
    }
    let min= Infinity;
    for( let i= 0;i< array.length;i++){
        if(min>array[i]){
            min= array[i];
        }
    }
    return min;
}
const arr1 = [3,5,1,8,-3,7,8];
let min1 = minOfArray(arr1);
console.log(arr1);
console.log(`min của mảng thứ nhất là ${min1}`);
const arr2=[7,2,6,9,20,56,89];
let min2= minOfArray(arr2);
console.log(arr2);
console.log(`min của mảng thứ 2 là ${min2}`);
const arr3=[];
let min3= minOfArray(arr3);
console.log(arr3);
console.log(`min của mảng thứ 3 là ${min3}`);
const arr4=[0,0,0,0,0,0];
let min4= minOfArray(arr4);
console.log(arr4);
console.log(`min của mảng thứ 4 là ${min4}`);

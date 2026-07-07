//always hungry
function alwaysHungry(arr){
    for(var i =0; i<arr.length ; i++){
        if(arr[i] === "food"){
            console.log("yummy");
            var foundFood=true;  
        }
    }
  if(!foundFood){
            console.log("I am hungry");
    }
}
alwaysHungry([3.14,"food","pie",true,"food"]);
alwaysHungry([31,2,3]);

//High Pass filter
function highPass(arr,cutOff){
    var filteredArr=[];
    for(var i=0; i<=arr.length;i++){
        if(arr[i] > cutOff){
            filteredArr.push(arr[i]);
        }
    }
    return filteredArr;
}
var result= highPass([6,8,3,10,-2,5,9],5);
console.log(result);

//better than average
function betterThanAverage(arr) {
    var sum = 0;
    
    // calculate the average
    for(var i=0;i<arr.length;i++){
        sum=sum+arr[i];
    }
    var avg=sum/arr.length;
    var count=0;
    for(var i=0;i<arr.length;i++){
        if(arr[i]>avg){
            count++;
        }
    }
    return count;
}

var result = betterThanAverage([6, 8, 3, 10, -2, 5, 9]);
console.log(result); // expect back 4

//reverse array
//easy way
function reverse(arr) {
    return arr.reverse();
}

var result = reverse(["a", "b", "c", "d", "e"]);
console.log(result); 
//detailed
function reverse(arr) {
    for (var i = 0; i < arr.length / 2; i++) {
        var temp = arr[i];
        arr[i] = arr[arr.length - 1 - i];
        arr[arr.length - 1 - i] = temp;
    }

    return arr;
}

var result = reverse(["a", "b", "c", "d", "e"]);
console.log(result); // ["e", "d", "c", "b", "a"]

//Fibofibonacci
function fibonacciArray(n) {
    var fibArr = [0, 1];

    for (var i = 2; i < n; i++) {
        fibArr[i] = fibArr[i - 1] + fibArr[i - 2];
    }

    return fibArr;
}

var result = fibonacciArray(10);
console.log(result); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
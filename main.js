//print numbers from 1 to 10

for (var i =1; i<=10;i++){
    console.log(i);
}

//print numbers from 10 to 1
for (var i =10; i>=1;i--){
    console.log(i);
}

//print even numbers from 1 to 20
for(var i=1; i<=20;i++){
    if(i%2 === 0){
        console.log(i);
    }
}
//print odd numbers from 1 to 20
for(var i=1; i<=20;i++){
    if(i%2 !== 0){
        console.log(i);
    }
}

//sum of numbers from 1 to 10
var sum=0;
for(var i=1;i<=10;i++){
    sum+=i;
}
console.log(sum);

//FizzBuzz 1 to 30
for(var i =1; i<=30; i++){
    
    if(i%3 == 0 && i%5==0){
        console.log("FizzBuzz");
    }
    else if (i%5 ==0){
       console.log("Buzz"); 
    }
    else if (i%3 ==0){
        console.log("Fizz")
    }
    else{
        console.log(i);
    }
}
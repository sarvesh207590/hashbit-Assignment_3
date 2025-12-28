// Q10) Write a function to reverse a string.
// Input - Hello
// Outpur - olleH

function reverse(input){

let arr=input.split("")
let i=0;
let j=input.length-1;

while(i<j){
  let temp=arr[i];
  arr[i]=arr[j];
  arr[j]=temp;
  i++;
  j--;
}

return arr.join("")
}

console.log(reverse("Hellow"))
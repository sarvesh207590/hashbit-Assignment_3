// Q2) let str = 'I love my India'
// output expected = 'India my love I'
// Write code for this.

let str = 'I love my India'

let arr=str.split(' ');

let i=0;
let j=arr.length-1;
while(i<j){
  let temp=arr[i];
  arr[i]=arr[j];
  arr[j]=temp;
  i++;
  j--;
}

str=arr.join(' ')

console.log(str)
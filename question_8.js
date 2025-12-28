// Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
// Example - 456 - 4+5+6 = 15 - 1+5 = 6.

n = 456;
while (n >= 10) {

    sum = 0
    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10)
    }
    n = sum
}

console.log(n)
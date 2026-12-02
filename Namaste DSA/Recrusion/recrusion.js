// Print n to 1 using recursion

function print(n){

    // Always write a base case as a first step  in recursion
    if(n==0 || n<1 )return;
    console.log(n);
    n = n-1
    print(n)

    // Print(--n) - this is also a valid way to write the above code

}

a = 2

print(a)

// Print 1 to n using recursion



function print1(n){

    if(n>x) return 
    console.log(n)
    n=n+1 
    print1(n)

    // print(++n) -  this is also a valid way to write the above code

}
x = 10

print1(1)

// Basic sum Recursion formula is 

sum(n) = n + sum(n-1)  // sum(0) = 0


// Sum of first n numbers


function sum(n){

    if(n==0) return 0

    return n + sum(n-1)

}

// Sum of all numbers in array using Recursion

let arr = [5, 2, 6, 1, 3];

function sumOfArray(n){

    if(n==0) return arr[n] // arr[0]

    return arr[n] + sumOfArray (n-1)

}
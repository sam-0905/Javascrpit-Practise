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

// By calling the function sumOfArray with the last index of the array, we can get the sum of all elements in the array. It takes the last index of the array as an argument and recursively adds the elements of the array until it reaches the base case (n==0).

sumOfArray(arr.length-1)  // arr.length-1 = 4



// Sum of odd numbers in array using Recursion

function sumOfOddArray(n){

    isOdd = arr[n] % 2 != 0 

    if(n ==0 ) return isOdd ?  arr[n] : 0

    return (isOdd ? arr[n] : 0 ) + sumOfOddArray(n-1)

}


//Function to calculate factorial of a number using Recursion


function factorial(n){
    if(n==0 || n ==1 ) return 1
    return n * factorial(n-1)
}


// Power of Two

/**
 * The first base case would be if 1 return true, because 2^0 = 1. 
 * The second base case would be if n is less than 1 return false, because 2 raised to any negative number is not a power of two.
 * Third would be if odd number return false, because 2 raised to any positive integer is always even.
 * */ 


function isPowerOfTwo(n){
    if(n==1) return true
    else if(n<1 || n%2!=0) return false

    return isPowerOfTwo(n/2)
}


// fibonacci series using Recursion

// The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones, usually starting with 0 and 1. 

// The recursive formula for Fibonacci is:

// fib(n) = fib(n-1) + fib(n-2)  // fib(0) = 0, fib(1) = 1  

// It will calculate using the index of the Fibonacci series. For example, if we call fib(5), it will return the 5th number in the Fibonacci series, which is 5 (0, 1, 1, 2, 3, 5).


function fib(n){
    if( n <= 1) return n
        return fib(n-1) + fib(n-2)
}
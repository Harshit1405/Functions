/*Create a function named checkAge. It should accept one parameter
age.
 If age is greater than 18, it should return "You are an adult".
 Otherwise, it should return "You are not an adult."
 Call the function with different age values and print the results.*/

function checkAge(age) {
    if (age>18) {
     return "You are an adult";
        
    }
    else{
        return "You are not an adult."
    }
}
console.log(checkAge(20));

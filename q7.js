/*Create a function named getUserEmail. It should accept one parameter
email.
 Inside the function, use an if condition to check if email is undefined or
"falsy" (like if (!email)).
 If email does not exist, return "Please provide an email."
 If email exists, return "Please provide an email.".
 Call the function once without an argument and once with a valid email,
and print the results.*/

function getUserEmail(email) {
    if (!email) {
        return "Please provide an email."
        
    }
    else{
        return `your email is ${email}`
    }
}
console.log(getUserEmail("harshit@Email.com"));

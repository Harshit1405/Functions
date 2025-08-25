/*Create a function named loginUserMessage. It should accept one
parameter username and set a default value of "guest".*/
/*If no argument is provided, the function should return "Welcome back,
guest!".
*/


function loginUserMessage(username="guest") {
    
   return `welcome back ${username}` ;

}
console.log( loginUserMessage())
console.log( loginUserMessage("Harshit"))





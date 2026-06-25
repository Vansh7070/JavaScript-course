const accountId = 13205   //const has fix values it will be not change
let  accountEmail = "vansh@yahoo.com"
var accountPassword = "7895"
/* 
perfer not to use var 
because of issue inn block scope and functional scope
*/

let accountState;
accountCity = "Ahmedabad"

// accountId = 7 not allowed for change

accountEmail ="vh@yo.com"
accountPassword = "78594"
accountCity = "gandhinagar"

console.log(accountId);

console.table([accountId, accountEmail, accountCity,accountPassword, accountState])   
//this console.table is for the multiple declation in table formate

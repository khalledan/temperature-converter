/*console.log("llmed");
window.alert('this is an alert');
window.alert('i like pizza');
//comment
/*long comment 
//document.getElementById("myh1").textContent ="hello";
//document.getElementById("myP").textContent="I like pizza!";
//let x;
//x=1213;
console.log(x); 
let age=25;
console.log(`you are ${age} years old `);
let username;
username = window.prompt("entre votre  nome");
console.log(username);*/ 
let username;
document.getElementById("mysubmit").onclick = function() {
     username= document.getElementById("mytext").value;
     document.getElementById("myh1").textContent=`Welcome dear ${username}`
    console.log(username);
}

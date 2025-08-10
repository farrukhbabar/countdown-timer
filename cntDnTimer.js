const lastDate= "Sun Mar 30 2025 10:00 ";

const remainingDays=document.querySelector("#days");
const remainingHours=document.querySelector("#hours");
const remainingMins=document.querySelector("#mins");
const remainingSec=document.querySelector("#seconds");

document.querySelector("#endDate").innerHTML=lastDate;

const clock=()=>{
    const end=new Date(lastDate);
    const today=new Date();
    const differnce=end-today;
    
    if(differnce<0) return;
    // if statement is for that ky jab time end ho jaya time minus me na chlna shuru ho jaya
    // agr nahi likhty to minus me chlna shuru ho jna tha

    // values count ki hain chat gpt sy days hours mins or secs ki haha
    const days=Math.floor(differnce/(1000 * 60 * 60 * 24));
    const hours=Math.floor((differnce % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins=Math.floor((differnce % (1000 * 60 * 60)) / (1000 * 60));
    const sec=Math.floor((differnce % (1000 * 60)) / 1000);
   
    remainingDays.value=days;
    remainingHours.value=hours;
    remainingMins.value=mins;
    remainingSec.value=sec; 
    
}
clock();

setInterval(()=>{
    clock();
},1000)

// // this function is for showing every second being less on screen
// //mean agr ya function nai likhen gy to second to kam hoga lakin screen prr show nahi hoga 
// //iss liya ham ny ya function lagya hai ky hrr second ya clock function jab bhi run kry usko
// //hrr second run kry oor screen prr show krwaya
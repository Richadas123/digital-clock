
const main=document.querySelector("#main");

setInterval(()=>{
    let currentTime=new Date();
    main.textContent= currentTime.toLocaleTimeString();
},1000)




let allIpones=document.querySelector(".icons");
let mainImg=document.querySelector(".the-contat img");
    allIpones.addEventListener("click",(e)=>{
        
      let imgSrc=e.target.getAttribute("src");
     mainImg.setAttribute("src",imgSrc);
    //  console.log(imgSrc);
     
       if(imgSrc==="./images/0.png"){
document.body.style.backgroundColor="#f1c40f";  
       }
       else if(imgSrc==="./images/1.png"){
document.body.style.backgroundColor="#2c3e50";     
       }
              else if(imgSrc==="./images/2.png"){
document.body.style.backgroundColor="#4a90e2";     
       }
                 else if(imgSrc==="./images/3.png"){
document.body.style.backgroundColor="#2ecc71";     
       }
                    else if(imgSrc==="./images/4.png"){
document.body.style.backgroundColor="#e74c3c";     
       }
        
    })


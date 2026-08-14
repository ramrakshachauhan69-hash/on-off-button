const btn = document.querySelector(".btn");

let mode ="light";
function darkLight(){
    if(mode==="light"){
        btn.style ="margin-left:70px";
        mode="dark";
        document.body.style="background-color-black; color:white"
    }else{
        btn.style="margin-left:4px";
        mode="light";
        document.body.style="background-color:white;color:black"
    }
}
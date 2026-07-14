function login(){
    let email=document.getElementById("email").value;

    let pass= document.getElementById("password").value;

    let error=document.getElementById("error");

    if(email==="admin@123" && pass==="123"){
        localStorage.setItem("isLoggedIn" ,"true");
        localStorage.setItem("user","email");
        window.location.href="index.html";
    }else{
        error.innerText="Invalid password or email";
    }
}


function togglepassword(){
    let passinput=document.getElementById("password"); 
    if(passinput.type==="password") {
        passinput.type="text";
    } else{
        passinput.type="password";
    }

}
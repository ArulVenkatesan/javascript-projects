var username = document.getElementById("username")
var email = document.getElementById("email")
var password = document.getElementById("password")
var btn = document.getElementById("btn")

//assigning regex
var nameregex = /^[a-zA-Z]+$/
var emailregex = /^[a-zA-Z0-9]+@gmail\.com/
var passregex = /^.{6,}$/

//event listener function
btn.addEventListener("click",function(){
    var uservalue = username.value
    var emailvalue = email.value
    var passvalue = password.value
    var validate = true

    if(nameregex.test(uservalue)==false){
        document.querySelector(".nameerror").style.display = "block"
        validate = false
    }
    else{
         document.querySelector(".nameerror").style.display = "none"
    }
    

    if(emailregex.test(emailvalue)==false){
        document.querySelector(".emailerror").style.display = "block"
        validate = false
    }
    else{
         document.querySelector(".emailerror").style.display = "none"
    }
    

    if(passregex.test(passvalue)==false){
        document.querySelector(".passworderror").style.display = "block"
        validate= false
    }
    else{
         document.querySelector(".passworderror").style.display = "none"
    }
    
    if(validate==true){
         alert("form submitted")
    }
}
)
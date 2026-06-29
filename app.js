var form = document.getElementById("myForm");

form.addEventListener("submit", function(e){
e.preventDefault(); // page reload roke ga

var name = document.getElementById("name").value.trim();
var email = document.getElementById("email").value.trim();
var pass = document.getElementById("password").value;
var cpass = document.getElementById("cpassword").value;
var address = document.getElementById("address").value.trim();
var contact = document.getElementById("contact").value.trim();

var isValid = true;

// sab error hide karo pehle
document.querySelectorAll(".error").forEach(function(el){el.style.display="none";});

if(name == ""){
document.getElementById("nameError").style.display="block";
isValid = false;
}

if(email == "" || email.indexOf("@") == -1){
document.getElementById("emailError").style.display="block";
isValid = false;
}

if(pass == ""){
document.getElementById("passError").style.display="block";
isValid = false;
}

if(cpass != pass){
document.getElementById("cpassError").style.display="block";
isValid = false;
}

if(address == ""){
document.getElementById("addError").style.display="block";
isValid = false;
}

if(contact == ""){
document.getElementById("conError").style.display="block";
isValid = false;
}

if(isValid){
document.getElementById("successMsg").style.display="block";
form.reset(); // form clear kar de
}

});

// Enter key se submit - ye line zaroori hai
form.addEventListener("keypress", function(e){
if(e.key == "Enter"){
form.dispatchEvent(new Event("submit"));
}
});
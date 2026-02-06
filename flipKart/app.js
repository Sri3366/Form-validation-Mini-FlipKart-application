let namePattern=/^[A-Z][a-z]{3,8}$/;
let passwordPattern=/^[A-Z][a-z!@#$%^&*]{4,7}[0-9]$/;
let mobilePattern=/^[6-9][0-9]{9}$/;
let aadharPattern=/^[0-9]{4} [0-9]{4} [0-9]{4}$/;
let pancardPattern=/^[A-Z]{5}[0-9]{4}[A-Z]$/;
let emailPattern = /^[a-z0-9]{8,}@[a-z]{5}\.[a-z]{2,3}$/;


function isvalid(){

let username=document.getElementById('username').value;
let password=document.getElementById('password').value;
let mobile = document.getElementById('mobile').value;
let aadhar = document.getElementById('aadhar').value;
let pan = document.getElementById('pan').value;
let email = document.getElementById('email').value;
let check=true

let erroru=document.getElementById('erroru');
let errorp=document.getElementById('errorp');
let errorm = document.getElementById('errorm');
let errora = document.getElementById('errora');
let errorpan = document.getElementById('errorpan');
let errore = document.getElementById('errore');
//username validation
if(!namePattern.test(username)){
    erroru.innerText="Please enter valid username"
    erroru.style.color="red"
    check=false
}
else{
    erroru.innerText=""
}

//password validation
if(!passwordPattern.test(password)){
    errorp.innerText="Please enter valid password"
    errorp.style.color="red"
    check=false
}
else{
    erroru.innerText=""   
}

// Mobile Validation
if (!mobilePattern.test(mobile)) {
    errorm.innerText = "Enter 10 digit mobile starting with 6-9";
    errorm.style.color = "red";
    check = false;
} else {
    errorm.innerText = "";
}

// Aadhar Validation (Expects spaces: 0000 0000 0000)
if (!aadharPattern.test(aadhar)) {
    errora.innerText = "Enter 12 digits with spaces";
    errora.style.color = "red";
    check = false;
} else {
    errora.innerText = "";
}

// PAN Validation
if (!pancardPattern.test(pan)) {
    errorpan.innerText = "Enter valid PAN (ABCDE1234F)";
    errorpan.style.color = "red";
    check = false;
} else {
    errorpan.innerText = "";
}
// Email Validation
if (!emailPattern.test(email)) {
    errore.innerText = "Email must be 8+ chars before @";
    errore.style.color = "red";
    check = false;
} else {
    errore.innerText = "";
}
if(check){
    alert("success...")
}
return check;
}








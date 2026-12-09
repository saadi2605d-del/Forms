var form = document.getElementById("register")
var userid = document.getElementById("userid")
var username = document.getElementById("username")
var useremail = document.getElementById("useremail")
var userpasssword = document.getElementById("userpassword")

var forms = document.getElementById("Login")

var loginuseremail = document.getElementById("LoginUserEmail")
var loginuserpassword = document.getElementById("LoginUserpassword")

form.onsubmit = function(e){
    e.preventDefault();


var users = {
    userid: userid.value,
    Username: username.value,
    Useremail: useremail.value,
    Userpassword: userpassword.value,
}
    localStorage.setItem("users", JSON.stringify(users))
}

loginform.onsubmit = function (e) {
    e.preventDefault();

    var data = localStorage.getItem("users")
    var userdata = JSON.parse(data)

    if(userdata.useremail ==)
}
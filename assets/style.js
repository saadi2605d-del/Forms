var form = document.getElementById("register")
var userid = document.getElementById("userid")
var username = document.getElementById("username")
var useremail = document.getElementById("useremail")
var userpassword = document.getElementById("userpassword")

// login
var forms = document.getElementById("login")
var loginuseremail = document.getElementById("loginuseremail")
var loginuserpassword = document.getElementById("loginuserpassword")

form.onsubmit = function(e){
    e.preventDefault();


var users = {
    userid: userid.value,
    username: username.value,
    useremail: useremail.value,
    userpassword: userpassword.value,
}
    localStorage.setItem("users", JSON.stringify(users))
}

forms.onsubmit = function (e) {
    e.preventDefault();

    var data = localStorage.getItem("users")
    var userdata = JSON.parse(data)

    if(userdata.useremail == loginuseremail.value && userdata.userpassword == loginuserpassword.value){

        alert("Welcome User" + " " + userdata.username)
}else {
    alert("Wrong Info")
}
}

async function userfetch() {
    try{

        var response = await fetch("https://jsonplaceholder.typicode.com/users")

        if (!response.ok) {
            throw Error `HTTP Status ${response.status}`
        }

        var data = await response.json();

        data.forEach(function(item){
            console.log(item.name)
        })
    }
    catch {
        console.error();
    }
}

userfetch()

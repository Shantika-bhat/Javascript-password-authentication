function generatePassword(){

    let length = document.getElementById("length").value;

    if(length == ""){
        alert("Please enter password length");
        return;
    }

    let characters = "abcdefghijklmnopqrstuvwxyz";

    if(document.getElementById("uppercase").checked){
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if(document.getElementById("numbers").checked){
        characters += "0123456789";
    }

    if(document.getElementById("symbols").checked){
        characters += "!@#$%^&*()_+";
    }

    let password = "";

    for(let i = 0; i < length; i++){

        let randomIndex = Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];
    }

    document.getElementById("password").value = password;

}

function copyPassword(){

    let password = document.getElementById("password");

    password.select();

    navigator.clipboard.writeText(password.value);

    alert("Password Copied!");
}
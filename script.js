const postForm = document.getElementById('getForm'); //refers to the sign-up form in index.html

postForm.addEventListener('submit', async (e) => {
    e.preventDefault(); //prevents the default form submission behavior
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    alert("Welcome " + username + "!" + "\nYou are successfully registered!");

    document.getElementById('result').innerHTML = 'Username : ' 
    + username + '<br>Email Address : ' + email + '<br>Password : ' + password;

    console.log("Username : " + username + "\nEmail Address : " + 
        email + "\nPassword : " + password);

    
});
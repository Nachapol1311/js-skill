const username = "admin";
const password = "1234";
const isActive = true;

if ((username === "admin") && (password === "1234")){

    if (!isActive){
        console.log('Account Disabled');
    }
    else {
        console.log('Login Successful');
    }

}
else {
    console.log('Invalid Credentials');
}
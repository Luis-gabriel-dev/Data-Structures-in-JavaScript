function validatePasswordWithRegex(str){
    const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@#$%^&+=!?.*]).{8,}$/;
    return regex.test(str);
}

function validatePasswordWithRegex2(str){
    const regex1 = /.{8,}/;
    const regex2 = /[a-zA-Z]/;
    const regex3 = /\d/;
    const regex4 = /[@#&]/;

    return regex1.test(str) && regex2.test(str) 
           && regex3.test(str) && regex4.test(str);
}

console.log(validatePasswordWithRegex("amerca1@"));
console.log(validatePasswordWithRegex("amrca154682"));

console.log("----------------------------------------");

//using the second function:
console.log(validatePasswordWithRegex2("amerca1@"));
console.log(validatePasswordWithRegex2("amrca154682"));
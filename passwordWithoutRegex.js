function validatePassword(str){
    if(str.length < 8){
        return false;
    }
    if(!hasLetter(str)){
        return false
    }
    if(!hasNumber(str)){
        return false
    }
    if(!hasSpecialCharacter(str)){
        return false
    }
    return true;
}

function hasLetter(str){
    for(let i=0; i <str.length; i++){
        if((str[i] >= 'a' && str[i] <= 'z') || (str[i] >= 'A' && str[i] <= 'Z')){
            return true;
        }
    }
    return false;
}

function hasNumber(str){
    for(let i=0; i <str.length; i++){
        if((str[i] >= '0' && str[i] <= '9')){
            return true;
        }
    }
    return false;
}

function hasSpecialCharacter(str){
    for(let i=0; i <str.length; i++){
        if((str[i] === '@' || str[i] === '#' || str[i] === '&')){
            return true;
        }
    }
    return false;
}

//console.log(hasLetter("abcde"));
//console.log(hasLetter("11111"));
//console.log(hasLetter("1A111"));

console.log(validatePassword("amerca1@"));
console.log(validatePassword("amrca154682"));
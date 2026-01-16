function isAnagram(s, t){
    const sSorted = s.split('').sort().join('');
    const tSorted = t.split('').sort().join('');

    return sSorted === tSorted;
}

console.log(isAnagram("anagram", "nagaram")); //true
console.log(isAnagram("rat","cat")); //false
console.log(isAnagram("batata", "attaba")); //true
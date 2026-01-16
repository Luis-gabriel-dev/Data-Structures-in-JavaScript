//this way is bad
function isAnagram(s, t){
    const sArray = s.split('');
    const tArray = t.split('');

    sArray.sort();
    tArray.sort();

    const sSorted = sArray.join('');
    const tSorted = tArray.join('');
}

//this is the correct way
function isAnagram1(s, t){
    const sSorted = s.split('').sort().join('');
    const tSorted = t.split('').sort().join('');

    return sSorted === tSorted;
}

//another ways

//using object:
function isAnagramObject(s, t) {
  if (s.length !== t.length) return false;

  const count = {};

  for (let char of s) {
    count[char] = (count[char] || 0) + 1;
  }

  for (let char of t) {
    if (!count[char]) return false;
    count[char]--;
  }

  return true;
}

//console.log(isAnagramObject("roma", "amor"));

//using map:
function isAnagramMap(s, t) {
  if (s.length !== t.length) return false;

  const map = new Map();

  for (let c of s) {
    map.set(c, (map.get(c) || 0) + 1);
  }

  for (let c of t) {
    if (!map.has(c) || map.get(c) === 0) return false;
    map.set(c, map.get(c) - 1);
  }

  return true;
}

//console.log(isAnagramMap("batata", "attaba"));

//array[26]:
function isAnagramArray(s, t) {
  if (s.length !== t.length) return false;

  const letters = new Array(26).fill(0);

  for (let i = 0; i < s.length; i++) {
    letters[s.charCodeAt(i) - 97]++;
    letters[t.charCodeAt(i) - 97]--;
  }

  for (let n of letters) {
    if (n !== 0) return false;
  }

  return true;
}

//console.log(isAnagramArray("listen", "silent"));

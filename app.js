 function capitalizeWords(text) {
   return text
    .split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hello my name is harry"));




function isValidNumber(phoneNumber) {
if (phoneNumber.startsWith("+7") && phoneNumber.length === 12) {
 return true;
  } else {
     return false;
    }
}
 console.log(isValidNumber("+71234567890"));
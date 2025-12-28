// Q4) Take any string with minimum 20 characters. Count number of consonant and vowel in the string.
let string="Hii How are you ?   "
string=string.toLowerCase()
let consonant=0;
let vowel=0;

for(let ch of string){
    if(ch >='a' && ch<="z"){
        if("aeious".includes(ch)){
            vowel++
        }
        else{
            consonant++;
        }
    }
}

console.log("no of consonets are",consonant,"vowels are",vowel)
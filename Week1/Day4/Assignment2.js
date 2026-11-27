// Example 1
let str1 = "Hello World"
let last = str1.split(" ")
console.log(last[1].length)

//Example 2
let str2 ="   fly me   to   the moon  "
let trim1 = str2.trim()
let last1 = trim1.split(" ")
let length1 = last1.length
console.log(last1[length1-1].length)


//Example 3
function anagram(word1,word2)
{
    let split1 =  word1.split('')
    let split2 = word2.split('')
    let sort1 = split1.sort().join('')
    let sort2 = split2.sort().join('')
  // console.log(sort1,sort2)
    if(sort1===sort2)
    {
        console.log("true")
    }
    else{
        console.log("false")
    } 

}
anagram("listen","silent")
anagram("hello","world")
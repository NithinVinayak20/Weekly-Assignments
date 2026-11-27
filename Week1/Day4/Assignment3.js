function palindrome(str)
{
let reverse = ""
for(let i = str.length-1;i>=0; i--)
{
    reverse+=str[i]
    
}

if(str==reverse)
{
    console.log("It is palindrome")
}
else
{
    console.log("It is not palindrome")
}
}
palindrome("nitin")
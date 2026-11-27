function launchBrowser(Browser)
{
if(Browser==="Chrome")
{
    console.log("Launch in chrome");
    
} else if(Browser==="Edge")
{
    console.log("Launch in Edge")
}else
{
    console.log("Launch in Safari")
}
}

function testType(test){
    switch (test) {
        case "Smoke":
            console.log("Perform smoke testing")
            break;
        case "Sanity":
            console.log("Perform Sanity testing")
            break;
        case "Regression":
            console.log("Perform Regression testing")
            break;
        default:
            console.log("Perform smoke testing")
            break;
    }
} 
launchBrowser("Safari")
testType(" ")
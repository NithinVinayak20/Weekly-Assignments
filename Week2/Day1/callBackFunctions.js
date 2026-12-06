let browser = "Chrome"
function checkBrowserVersion(call){
   setTimeout(()=>{call(browser)},2000)

   }

function displayBrowserVersion(version){
    console.log("Version of the browser is "+browser)
}
checkBrowserVersion(displayBrowserVersion)
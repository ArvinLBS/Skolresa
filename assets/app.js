//const { startTransition } = require("react");

const token = "eyJ4NXQiOiJaV05sTURNNE56SmpZelZrT1dFNU16RTFNalF5TTJaaE5XSm1ORE0zWkRVMk9HRXdOVGxqWVRjNE1tWTNPRGcwWW1JeFlqSTFPVGMzTjJWallqZzRNdyIsImtpZCI6IlpXTmxNRE00TnpKall6VmtPV0U1TXpFMU1qUXlNMlpoTldKbU5ETTNaRFUyT0dFd05UbGpZVGM0TW1ZM09EZzBZbUl4WWpJMU9UYzNOMlZqWWpnNE13X1JTMjU2IiwiYWxnIjoiUlMyNTYifQ.eyJzdWIiOiJIMHAyUkdaM2lPSnphVmFzNjh6cnpabmgzSm9hIiwiYXV0IjoiQVBQTElDQVRJT04iLCJiaW5kaW5nX3R5cGUiOiJyZXF1ZXN0IiwiaXNzIjoiaHR0cHM6XC9cL2V4dC1hcGkudmFzdHRyYWZpay5zZVwvdG9rZW4iLCJ0aWVySW5mbyI6eyJVbmxpbWl0ZWQiOnsidGllclF1b3RhVHlwZSI6InJlcXVlc3RDb3VudCIsImdyYXBoUUxNYXhDb21wbGV4aXR5IjowLCJncmFwaFFMTWF4RGVwdGgiOjAsInN0b3BPblF1b3RhUmVhY2giOnRydWUsInNwaWtlQXJyZXN0TGltaXQiOjAsInNwaWtlQXJyZXN0VW5pdCI6bnVsbH19LCJrZXl0eXBlIjoiUFJPRFVDVElPTiIsInN1YnNjcmliZWRBUElzIjpbeyJzdWJzY3JpYmVyVGVuYW50RG9tYWluIjoiY2FyYm9uLnN1cGVyIiwibmFtZSI6ImFwaTAwMTMtcHIiLCJjb250ZXh0IjoiXC9wclwvdjQiLCJwdWJsaXNoZXIiOiJhZG1pbiIsInZlcnNpb24iOiJ2NCIsInN1YnNjcmlwdGlvblRpZXIiOiJVbmxpbWl0ZWQifV0sImF1ZCI6Imh0dHBzOlwvXC9leHQtYXBpLnZhc3R0cmFmaWsuc2UiLCJuYmYiOjE3NTk0Nzk4MTUsImFwcGxpY2F0aW9uIjp7Im93bmVyIjoiSDBwMlJHWjNpT0p6YVZhczY4enJ6Wm5oM0pvYSIsInRpZXJRdW90YVR5cGUiOm51bGwsInRpZXIiOiJVbmxpbWl0ZWQiLCJuYW1lIjoiU2tvbHVwcGdpZnQiLCJpZCI6NDIyNCwidXVpZCI6Ijk5YzYyOWNkLTA0NDYtNGEwMi04NmE4LTMxNGFkYmY0NmYzNSJ9LCJhenAiOiJIMHAyUkdaM2lPSnphVmFzNjh6cnpabmgzSm9hIiwic2NvcGUiOiJhcGltOnN1YnNjcmliZSIsImV4cCI6MTc1OTU2NjIxNSwiaWF0IjoxNzU5NDc5ODE1LCJiaW5kaW5nX3JlZiI6ImEyMGFlMzNkNWUxYjkwYTBjOWZlODI3ZjA0MDE4ZTdiIiwianRpIjoiOWE1MTZiNDQtYTdjOC00YWJjLTgzNDQtN2RiNWRjMGJkNGE0In0.ZCF3yVhK3YnXVeF2Pebxag1aViaQseON6Png-0T38xu3dJWCTOVlAfJh-UvT7kJGXmSQpFujcjsirglJsYHun2I1Aq9NNbh0z5_G15sO9cqakRg1nkXrD1XlilX37sYUIzTtxYwI0Uqv2uJqSp8OteEx-QUTaxmNw8LxQ0tI_st6_6fxAmfN0Oh0zO7VxSI5Jyv5mevQeEuHRJtCsGxMVxqPDfmxw6oZe4qmly6BYO4QBXeVyZR02luX7J_3exh2VVpgM5caCF4V8h9JSVz2IPdWg-Ghl1wgqp-hZ_o6TJd9NDA4QWCl3c5LjB-Bt1L-547Ke70Zf6HQsnP7HCHA0A";
  var fromGid = localStorage.getItem("HomeGID");
var toGid = localStorage.getItem("SchoolGID");
var detailsUrl = "https://ext-api.vasttrafik.se/pr/v4/journeys/V3eyJUIjpbeyJSIjoiMXw0MjczN3w3fDgwfDIxMDQyMDIyIiwiTyI6MTUsIkQiOjE2fSx7IlIiOiIxfDQyNzE1fDI0fDgwfDIxMDQyMDIyIiwiTyI6NiwiRCI6OX1dfQ/details?includes=servicejourneycalls"
const allStopUrl = "https://ext-api.vasttrafik.se/pr/v4/stop-areas"
console.log(findAll());
var modal;
async function findTravel(from, to){
    if (fromGid !== null && toGid !== null) {
    let url = "https://ext-api.vasttrafik.se/pr/v4/journeys?originGid=" + from + "&destinationGid=" + to;
    let res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + temptoken
        },
        method: "GET"
    })
    data = await res.json();
    return data;
    } else {console.log("Test")}
}

async function findAll(){
    let res = await fetch(allStopUrl, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + temptoken
        },
        method: "GET"
    })
    all = await res.json();
    
    return all;
}



document.addEventListener("DOMContentLoaded", async function(){
    modal = document.getElementById("modal")
    BussNumber = document.getElementById("BussNumber")


})



document.getElementById("awayButton").addEventListener("click", async function(){
  
 if (fromGid !== null && toGid !== null) { 
    let trips = await findTravel(fromGid, toGid);
    console.log(trips.results);
    modal.classList.toggle("hidden")
    
    modal.innerText = trips.results[0].tripLegs[0].serviceJourney.line.name + " | "
    
    modal.innerText = modal.innerText + " Tid: " + trips.results[0].tripLegs[0].plannedDurationInMinutes  + " min"
    
    modal.innerText = modal.innerText + " | " + " Start hållplats: "

    modal.innerText = modal.innerText  + " " + trips.results[0].tripLegs[0].origin.stopPoint.name
       
  
    
    modal.innerText = modal.innerText + " | " + " Slut Destination: "
    modal.innerText = modal.innerText + " " + trips.results[0].tripLegs[0].destination.stopPoint.name
    
    
}
})


document.getElementById("HomeButton").addEventListener("click", async function(){
  
 if (toGid !== null && fromGid !== null) { 
    let trips = await findTravel(toGid, fromGid);
    console.log(trips.results);
   
    modal.classList.toggle("hidden")

   modal.innerText = trips.results[0].tripLegs[0].serviceJourney.line.name + " | "
    
    modal.innerText = modal.innerText + " Tid: " + trips.results[0].tripLegs[0].plannedDurationInMinutes  + " min"
    
    modal.innerText = modal.innerText + " | " + " Start hållplats: "

    modal.innerText = modal.innerText  + " " + trips.results[0].tripLegs[0].origin.stopPoint.name
       
  
    
    modal.innerText = modal.innerText + " | " + " Slut Destination: "
    modal.innerText = modal.innerText + " " + trips.results[0].tripLegs[0].destination.stopPoint.name
    
    
}
})



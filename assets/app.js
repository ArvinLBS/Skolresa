const token = "";
var fromGid = "";
var toGid = "";
const allStopUrl = "https://ext-api.vasttrafik.se/pr/v4/stop-areas"
var all = findAll();

async function findTravel(from, to){
    let url = "https://ext-api.vasttrafik.se/pr/v4/journeys?originGid=" + fromGid + "&destinationGid=" + toGid;
    let res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + token
        },
        method: "GET"
    })
    data = await res.json();
    return data;
}

async function findAll(){
    let res = await fetch(allStopUrl, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + token
        },
        method: "GET"
    })
    all = await res.json();
    return all;
}

document.addEventListener("DOMContentLoaded", async function(){
    console.log(await findTravel(fromGid, toGid))
    
})
const token = "eyJ4NXQiOiJaV05sTURNNE56SmpZelZrT1dFNU16RTFNalF5TTJaaE5XSm1ORE0zWkRVMk9HRXdOVGxqWVRjNE1tWTNPRGcwWW1JeFlqSTFPVGMzTjJWallqZzRNdyIsImtpZCI6IlpXTmxNRE00TnpKall6VmtPV0U1TXpFMU1qUXlNMlpoTldKbU5ETTNaRFUyT0dFd05UbGpZVGM0TW1ZM09EZzBZbUl4WWpJMU9UYzNOMlZqWWpnNE13X1JTMjU2IiwiYWxnIjoiUlMyNTYifQ.eyJzdWIiOiJIMHAyUkdaM2lPSnphVmFzNjh6cnpabmgzSm9hIiwiYXV0IjoiQVBQTElDQVRJT04iLCJiaW5kaW5nX3R5cGUiOiJyZXF1ZXN0IiwiaXNzIjoiaHR0cHM6XC9cL2V4dC1hcGkudmFzdHRyYWZpay5zZVwvdG9rZW4iLCJ0aWVySW5mbyI6e30sImtleXR5cGUiOiJQUk9EVUNUSU9OIiwic3Vic2NyaWJlZEFQSXMiOltdLCJhdWQiOiJodHRwczpcL1wvZXh0LWFwaS52YXN0dHJhZmlrLnNlIiwibmJmIjoxNzU3MDU4ODUzLCJhcHBsaWNhdGlvbiI6eyJvd25lciI6IkgwcDJSR1ozaU9KemFWYXM2OHpyelpuaDNKb2EiLCJ0aWVyUXVvdGFUeXBlIjpudWxsLCJ0aWVyIjoiVW5saW1pdGVkIiwibmFtZSI6IlNrb2x1cHBnaWZ0IiwiaWQiOjQyMjQsInV1aWQiOiI5OWM2MjljZC0wNDQ2LTRhMDItODZhOC0zMTRhZGJmNDZmMzUifSwiYXpwIjoiSDBwMlJHWjNpT0p6YVZhczY4enJ6Wm5oM0pvYSIsInNjb3BlIjoiYXBpbTpzdWJzY3JpYmUiLCJleHAiOjE3NTcxNDUyNTMsImlhdCI6MTc1NzA1ODg1MywiYmluZGluZ19yZWYiOiI3YWE4Mjg3ZDNlNDk5NzY3ZmI0N2M0NGM3NDA0ZDliNSIsImp0aSI6IjgyZjZiMmZmLWM1YmMtNDMyOC05ZjgwLWM1ZGVlNGUwNGU3ZiJ9.Axi7TVG6G6aJgnbyfXjJgkRXyqiu7q6j92zrQFBM9bPb4a7tdYc4oPqxxAGQ2Qe5oO2w00kf1RU8stQvPg62zLfr-bpZP1UOwOGJ6a25CHBw2QPT7430NL0l_8R9VNqKp0bAd5dOcPoc86iti4cUJJQIWUQbPlXzafv43vXra36aZkM2T_xLV_h_kMaNexG8YU73rx592AZcsESoex_IHrb_9mccIFWQavJKPXRrcpP-toWPJkb9_SBqYB-P_eN5icW2UC0NYk9AfJLblSLFc4GFuPsJqyLZbtgQxO3J9sF78pqIvkSDNfOd4XdaSzv_RPCddtmHIJa3OxOKzRXewA";
var fromGid = "9021014005012000";
var toGid = "9021014004945000";
const allStopUrl = "https://ext-api.vasttrafik.se/pr/v4/stop-areas"
console.log(findAll());

async function findTravel(from, to){
    let url = "https://ext-api.vasttrafik.se/pr/v4/journeys?originGid=" + fromGid + "&destinationGid=" + toGid;
    let res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "Authorization" :"Bearer " + temptoken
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
            "Authorization" :"Bearer " + temptoken
        },
        method: "GET"
    })
    all = await res.json();
    return all;
}

document.addEventListener("DOMContentLoaded", async function(){
    console.log(await findTravel(fromGid, toGid))
    
})
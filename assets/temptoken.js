const temptoken = "eyJ4NXQiOiJaV05sTURNNE56SmpZelZrT1dFNU16RTFNalF5TTJaaE5XSm1ORE0zWkRVMk9HRXdOVGxqWVRjNE1tWTNPRGcwWW1JeFlqSTFPVGMzTjJWallqZzRNdyIsImtpZCI6IlpXTmxNRE00TnpKall6VmtPV0U1TXpFMU1qUXlNMlpoTldKbU5ETTNaRFUyT0dFd05UbGpZVGM0TW1ZM09EZzBZbUl4WWpJMU9UYzNOMlZqWWpnNE13X1JTMjU2IiwiYWxnIjoiUlMyNTYifQ.eyJzdWIiOiJIMHAyUkdaM2lPSnphVmFzNjh6cnpabmgzSm9hIiwiYXV0IjoiQVBQTElDQVRJT04iLCJiaW5kaW5nX3R5cGUiOiJyZXF1ZXN0IiwiaXNzIjoiaHR0cHM6XC9cL2V4dC1hcGkudmFzdHRyYWZpay5zZVwvdG9rZW4iLCJ0aWVySW5mbyI6eyJVbmxpbWl0ZWQiOnsidGllclF1b3RhVHlwZSI6InJlcXVlc3RDb3VudCIsImdyYXBoUUxNYXhDb21wbGV4aXR5IjowLCJncmFwaFFMTWF4RGVwdGgiOjAsInN0b3BPblF1b3RhUmVhY2giOnRydWUsInNwaWtlQXJyZXN0TGltaXQiOjAsInNwaWtlQXJyZXN0VW5pdCI6bnVsbH19LCJrZXl0eXBlIjoiUFJPRFVDVElPTiIsInN1YnNjcmliZWRBUElzIjpbeyJzdWJzY3JpYmVyVGVuYW50RG9tYWluIjoiY2FyYm9uLnN1cGVyIiwibmFtZSI6ImFwaTAwMTMtcHIiLCJjb250ZXh0IjoiXC9wclwvdjQiLCJwdWJsaXNoZXIiOiJhZG1pbiIsInZlcnNpb24iOiJ2NCIsInN1YnNjcmlwdGlvblRpZXIiOiJVbmxpbWl0ZWQifV0sImF1ZCI6Imh0dHBzOlwvXC9leHQtYXBpLnZhc3R0cmFmaWsuc2UiLCJuYmYiOjE3NTg3OTU3MjUsImFwcGxpY2F0aW9uIjp7Im93bmVyIjoiSDBwMlJHWjNpT0p6YVZhczY4enJ6Wm5oM0pvYSIsInRpZXJRdW90YVR5cGUiOm51bGwsInRpZXIiOiJVbmxpbWl0ZWQiLCJuYW1lIjoiU2tvbHVwcGdpZnQiLCJpZCI6NDIyNCwidXVpZCI6Ijk5YzYyOWNkLTA0NDYtNGEwMi04NmE4LTMxNGFkYmY0NmYzNSJ9LCJhenAiOiJIMHAyUkdaM2lPSnphVmFzNjh6cnpabmgzSm9hIiwic2NvcGUiOiJhcGltOnN1YnNjcmliZSIsImV4cCI6MTc1ODg4MjEyNSwiaWF0IjoxNzU4Nzk1NzI1LCJiaW5kaW5nX3JlZiI6IjgwNDZlMmRkMWU0NTY0ZTAwMWYxZDY1MWFlMDYyMzI5IiwianRpIjoiNzgxMGEwZTItNjI1Mi00ZTU2LWFlYmItNTU1NmE5MjZmOGNjIn0.Qpe3_HT1djVPejfw6s-RS7xArdTwgRafrqyesO1t-ChnTwaQkuiy7kNoVfVG8BTZW5C7BWIBsbQF8VCBEhsadQDiAViWJgQcrSaxW2Ik_37HtcW0RN9Spfz0Tl_iYXkF4T10sbJfcSR1riIFPXjUrzjm4lMMdjRSO8ELzh0LHeY_EY2GnZpcUKjKwzXNr35kY_CbJ4zakOnMskNiNpccdktHOfjkz7MgL2qK0ogQPtUz7qU_DXS7qZ-0YLstQ3UrtDOf0qAyAPXA_yN6nbsMIE9mLwoxVYPChqg2S1Y88UQGArRe_4pjx46nWX3PD464rtXUQoeTB3fX3G3vEyusWQ";
const key = "Z0hoeUlVczF6UFh4VFZhWDhqVTI1R1NxbGE0YToyeTYzOU52NlpMcGQ1Q1BJTU5lNk44dW9JbWNh";
const POST = "https://ext-api.vasttrafik.se/token HTTP/1.1";



function CheckToken() {
    var answer = "";
    const token = localStorage.getItem("token");
    var exp = JSON.parse(token)
    console.log(exp);
    answer = (exp < 86400) ? "Sucess" : "Denied";
    console.log(answer)
    if (answer == "Denied" || answer == null) {SetToken(token)}
}   

async function SetToken(token) {
console.log("Generating new token")
let url = "https://ext-api.vasttrafik.se/token";


let res = await fetch(url, {
    method: "POST",
    headers: {
        "Content-type:" :"application/x-www-form-urlencoded",
        "Authorization" :"Basic" + key,
      
    },
    body:new URLSearchParams({
        grant_type: "client_credentials"
    })
})

data = await res.json()
data.time = new Date();
localStorage.setItem("token", JSON.stringify(data));


}
CheckToken()

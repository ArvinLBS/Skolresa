console.log(findAll());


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
})

function TripFilter(Array) {
var Start = document.getElementById("StartText")
var End = document.getElementById("SlutText")

console.log("test")

for (i = 0; i < Array.length; i++) {
        
        if (Array[i].name == Start.innerText) {
            console.log("FOUND START")
            console.log(Array[i].gid)
            fromGid = Array[i].gid;
            localStorage.removeItem("HomeGID")

            localStorage.setItem("HomeGID", Array[i].gid)
        }



    }

    for (i = 0; i < Array.length; i++) {
        
        if (Array[i].name == End.innerText) {
            console.log("FOUND END")
            console.log(Array[i].gid)
            toGid = Array[i].gid;
            localStorage.removeItem("SchoolGID")

            localStorage.setItem("SchoolGID", Array[i].gid)
            

        }

    }

}

function SearchCheck() {
var Start = document.getElementById("Start").value
var StartText = document.getElementById("StartText")
var SlutText = document.getElementById("SlutText")
var Slut = document.getElementById("Slut").value
   
    console.log(Start)
    StartText.innerText = Start;
    console.log(Slut)
    SlutText.innerText = Slut;


}


document.getElementById("Start").addEventListener("keyup", async function(KEY)  {
     const TripArray = await findAll();
     const SearchValue = KEY.target.value
console.log(KEY.target.value)
    const filteredArray = TripArray.filter(Station => {return Station.name.toLowerCase().includes(SearchValue)});

    console.log(filteredArray);
    DisplayStations(filteredArray)
});

async function TripList() {
 const TripArray = await findAll();
    DisplayStations(TripArray)

 
}

function DisplayStations(TripArray) {
    const htmlString = TripArray
    .map((Array) => {
        return `
        <li class="StationName">

        <h2 class="StationHeader">${Array.name}
        <h4  class="StartStation">Start</h4>
        <h4  class="EndStation">Slut</h4>

        </h2>
        </li>

        `;

    })
.join('')
document.getElementById("StationList").innerHTML = htmlString;


}




document.getElementById("SearchButton").addEventListener("click", async function(){
 const TripArray = await findAll();
console.log(TripArray)

SearchCheck()
TripFilter(TripArray)


})

document.getElementById("StationList").addEventListener("click", function(station) {


console.log(station.target.innerHTML)

if (station.target.classList.contains("StartStation")) {
    var TextElement = station.target.parentElement

    if(TextElement.getElementsByClassName("StationHeader")) {
var TextHeader = TextElement.getElementsByClassName("StationHeader")
console.log(TextHeader)
var Start = document.getElementById("Start")
var StartText = document.getElementById("StartText")


StartText.innerText = TextHeader[0].innerText;
Start.value = TextHeader[0].innerText;

    }



    



}

if (station.target.classList.contains("EndStation")) {
    var TextElement = station.target.parentElement

    if(TextElement.getElementsByClassName("StationHeader")) {
var TextHeader = TextElement.getElementsByClassName("StationHeader")
console.log(TextHeader)
var SlutText = document.getElementById("SlutText")
var Slut = document.getElementById("Slut")


SlutText.innerText = TextHeader[0].innerText;
Slut.value = TextHeader[0].innerText;

    }

}


})

document.getElementById("ClearButton").addEventListener("click", function Clear() {
console.log("Cleared")
localStorage.clear()

})



TripList()


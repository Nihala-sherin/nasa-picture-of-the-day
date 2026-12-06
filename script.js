//----------------------
const form=document.getElementById("search-form");
const searchInput=document.getElementById("search-input");
let searches=JSON.parse(localStorage.getItem("searches")||"[]");
//--------------------------
function getCurrentImageOfTheDay(){
    console.log("Function is running!");
    const currentDate=new Date().toISOString().split("T")[0];
    const url=`https://science.nasa.gov/wp-json/wp/v2/apod-basic?date=${currentDate}`;
    console.log(url);
    fetch(url).then(response=>{
        console.log("Received",response);
        return response.json()})
    .then(data=>{
        const imageData=data[0];
        displayImage(imageData);
       
    })
    .catch(error=>{
        console.log("Error fetching Nasa data:",error);
    })
}
getCurrentImageOfTheDay();
//---------------------------------
function displayImage(data){
 const container=document.getElementById("current-image-container");
  let mediaElement;
if (data.media_type === "image") {
    mediaElement = `
        <img src="${data.hdurl}" 
             alt="${data.title}">
    `;
} else {
    mediaElement = `
        <p>This APOD is a video.</p>
        <a href="${data.permalink}" target="_blank">
            Watch on NASA
        </a>
    `;
}
        container.innerHTML=`
    ${mediaElement}
    <h2>${data.title}</h2>
    <p class="explanation">${data.explanation}</p>`;
}

form.addEventListener("submit",function(event){
    event.preventDefault();
    const date=searchInput.value;
    if(!date){
        alert("please select a date");
        return;
    }
    getImageOfTheDay(date);
    saveSearch(date);
})

function getImageOfTheDay(date){
    const url=`https://science.nasa.gov/wp-json/wp/v2/apod-basic?date=${date}`;
    fetch(url).then(response=>response.json())
    .then(data=>{
        const imageData=data.find(item=>item.date===date);
        if(imageData)displayImage(imageData);
        else{
            console.log("No APOD found for this date")
        }
    })
    .catch(error=>{
        console.log("error fetching nasa data",error);
    })
}
//-----------
function saveSearch(date){
    if(!searches.includes(date)){
        searches.push(date);
        localStorage.setItem("searches",JSON.stringify(searches));
}
    addSearchToHistory();
}
//-------
function addSearchToHistory() {
    const historyList = document.getElementById("search-history");

    historyList.innerHTML = "";

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;

        li.addEventListener("click", function() {
            getImageOfTheDay(date);
        });

        historyList.appendChild(li);
    });
}
addSearchToHistory();
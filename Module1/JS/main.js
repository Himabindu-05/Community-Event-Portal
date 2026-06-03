console.log("Welcome to the Community Portal");
window.onload = function () {
    alert("Page Loaded Successfully");
};
const eventName = "Community Run";
const eventDate = "15 June 2026";
let seats = 50;
console.log(`Event Name: ${eventName}`);
console.log(`Event Date: ${eventDate}`);
console.log(`Available Seats: ${seats}`);
let events = [
    {
        name: "Community Run",
        seats: 20
    },
    {
        name: "Food Fair",
        seats: 15
    },
    {
        name: "Talent Show",
        seats: 0
    }
];
events.forEach(function(event){
    if(event.seats > 0){
        console.log(event.name + " Available");
    }
    else{
        console.log(event.name + " Full");
    }
});
function addEvent(eventName){
    console.log("New Event Added: " + eventName);
}
function registerUser(userName){
    console.log(userName + " Registered Successfully");
}
function filterEventsByCategory(category){
    console.log("Filtering Category: " + category);
}
addEvent("Music Festival");
function registrationCounter(){
    let total = 0;
    return function(){
        total++;
        return total;
    };
}
let count = registrationCounter();
console.log(count());
console.log(count());
class Event{
    constructor(name,seats){
        this.name = name;
        this.seats = seats;
    }
}
Event.prototype.checkAvailability = function(){
    return this.seats > 0;
};
let event1 = new Event("Food Fair",10);
console.log(event1.checkAvailability());
console.log(Object.entries(event1));
let eventList = [];
eventList.push("Community Run");
eventList.push("Food Fair");
eventList.push("Music Night");
let musicEvents = eventList.filter(function(event){
    return event.includes("Music");
});
console.log(musicEvents);
let displayEvents = eventList.map(function(event){
    return "Workshop on " + event;
});
console.log(displayEvents);
let container = document.querySelector("#eventContainer");
let card = document.createElement("div");
card.innerHTML = "<h3>Community Run</h3><p>Morning Fitness Event</p>";
container.appendChild(card);
document.getElementById("registerBtn").onclick = function(){
    alert("Quick Registration Successful");
};
fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(function(response){
    return response.json();
})
.then(function(data){
    console.log(data);
})
.catch(function(error){
    console.log(error);
});
async function loadData(){
    try{
        let response =
        await fetch("https://jsonplaceholder.typicode.com/posts/1");
        let data =
        await response.json();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}
loadData();
function showEvent(name = "Community Run"){
    console.log(name);
}
showEvent();
let details = {
    title : "Food Fair",
    place : "Community Hall"
};
let {title,place} = details;
console.log(title);
console.log(place);
let copiedEvents = [...eventList];
console.log(copiedEvents);
document.getElementById("eventForm")
.addEventListener("submit", function(event){
    event.preventDefault();
    let name =
    document.getElementById("name").value;
    let email =
    document.getElementById("email").value;
    let selectedEvent =
    document.getElementById("eventSelect").value;
    if(name === "" || email === ""){
        alert("Please fill all fields");
        return;
    }
    registerUser(name);
    seats--;
    alert(
        "Registration Successful\n\n" +
        "Name: " + name +
        "\nEvent: " + selectedEvent +
        "\nRemaining Seats: " + seats
    );
});
function sendRegistration(){
    fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method:"POST",
            body:JSON.stringify({
                user:"Community Member"
            }),
            headers:{
                "Content-type":"application/json"
            }
        }
    )
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        console.log("Registration Sent",data);
    })
    .catch(function(error){
        console.log(error);
    });
}
setTimeout(sendRegistration,2000);
console.log("Debugging Started");
let testValue = 100;
debugger;
console.log(testValue);
console.log(
"Frameworks like React and Vue make UI development easier using reusable components."
);
document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("rsvpForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const attending = document.getElementById("attending").value;

let rsvpData = JSON.parse(localStorage.getItem("rsvp") || "[]");

const guestID = "G" + Math.floor(Math.random()*100000);

rsvpData.push({
id:guestID,
name:name,
attending:attending
});

localStorage.setItem("rsvp", JSON.stringify(rsvpData));

document.getElementById("qrSection").style.display="block";

document.getElementById("qrcode").innerHTML="";

new QRCode(document.getElementById("qrcode"),{
text:guestID,
width:200,
height:200
});

form.style.display="none";

});

});
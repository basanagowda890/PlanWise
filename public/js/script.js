function updateDateTime() {

const now = new Date();

document.getElementById("datetime").innerHTML =
now.toLocaleString();

}

setInterval(updateDateTime,1000);

updateDateTime();

const quotes = [

"Success begins with a plan.",

"Small progress is still progress.",

"Focus on your goals.",

"Consistency beats motivation.",

"Every day is a fresh start."

];

const randomQuote =
quotes[Math.floor(Math.random()*quotes.length)];

document.getElementById("quote").innerHTML =
randomQuote;
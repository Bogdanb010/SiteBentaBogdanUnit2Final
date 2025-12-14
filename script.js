
var imagini = [
    "images/monitor1.png", 
    "images/monitor2.png", 
    "images/monitor3.png"
];

var index = 0;
var intervalId = null;

function startSlideshow(){
    if(intervalId !== null) return; 
	
    alert("Slideshow-ul a pornit! Imaginile se vor schimba la 3 secunde.");
    var imagineElement = document.getElementById("slide-img");

    intervalId = setInterval(function(){
        index++;
        
        if (index >= imagini.length){
            index = 0;
        }
        imagineElement.src = imagini[index];     
    }, 3000);
}
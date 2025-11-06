const button = document.getElementById('Bbutton');
const audio = new Audio('slip.mp3');
const audio2 = new Audio('csiki.mp3');
const h2 = document.getElementById('myh2');
const text = document.getElementById('myinput');
const button2 = document.getElementById('Bbutton2');
button2.style.position = "absolute";
button2.style.left = "2000px";
button.addEventListener("click", alertman)
button2.addEventListener("click", finish)
text.addEventListener("input", function() {
   if (text.value.toLowerCase() === "3") {
      finish();
      
   }
});
function alertman() {
    audio.currentTime = 0.4;
    audio.volume = 1.0;
    audio.play();
    const T =Math.floor(Math.random() * 500) + 1 ;
    const L =Math.floor(Math.random() * 500) + 1 ;
      button.style.position = "absolute";
      h2.style.position = "absolute";
       h2.style.top = T  * 1.5+ "px"
    h2.style.left = L + "px"
    button.style.top = T + "px"
    button.style.left = L  + "px"
     h2.textContent = "Jaj de bena";
    setTimeout(() => {
        h2.textContent = "";
    }, 1000);
}
function finish() {
    audio2.currentTime = 0.4;
    audio2.volume = 1.0;
    audio2.play();
    button2.style.position = "absolute";
    button2.style.left = button.style.left;
        button2.style.top = button.style.top;

     h2.style.position = "none";
       h2.style.top = button.style.top 
    h2.style.left = button.style.left
     h2.textContent = "nee megcsikiztél";
}
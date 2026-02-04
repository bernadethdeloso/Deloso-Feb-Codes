document.addEventListener("DOMContentLoaded", () => {

  // Elements
  const coords = document.getElementById("coords");
  const key = document.getElementById("key");
  const button = document.getElementById("myBtn");
  const btnState = document.getElementById("btnState");

  // Mouse coordinates
  document.addEventListener("mousemove", function (e) {
    if (coords) {
      coords.textContent = "X: " + e.clientX + ", Y: " + e.clientY;
    }
  });

  //Button hover
  document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("myBtn");
    const btnState = document.getElementById("btnState");
    
    if (btnState){
      btnState.style. display = "none";
    }

    if (button && btnState){
      button.addEventListener("click", function (){
        btnState.style.display = "block";
        btnState.textContent = "Button clicked";
      });
    }
  });

  // Key press
  document.addEventListener("keydown", function (e) {
    if (key) {
      key.textContent = "Key pressed: " + e.key;
    }
  });

  // Button click
  if (button && btnState) {
    button.addEventListener("click", function () {
      btnState.textContent = "Button clicked!";
    });
  }

});
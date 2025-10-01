 document.addEventListener("DOMContentLoaded", function () {
    
    const colorBox = document.getElementById("color-box");
    const changeBtn = document.getElementById("change-color-btn");
    changeBtn.addEventListener("click", () => {
      colorBox.style.backgroundColor = "tomato";
    });
  });
  
 function getRandomColor() {
    let randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return "#" + randomColor.padStart(6, "0");
  }

  document.addEventListener("DOMContentLoaded", function () {
    
    const colorBox = document.getElementById("color-box");
    const changeBtn = document.getElementById("change-color-btn");

    changeBtn.addEventListener("click", function () {
      
      colorBox.style.backgroundColor = getRandomColor();
    });
  });


const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/загруженное (6).jpg") {
    myImage.setAttribute("src", "images/hmhm.jpg");
  } else {
    myImage.setAttribute("src", "images/загруженное (6).jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Tyler Durden, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Tyler Durden, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
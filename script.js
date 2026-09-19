
const words = [
    "AI & ML Student",
    "Web Developer",
    "Python Programmer",
    "Data analytics Enthusiast",
    "Future Software Engineer"
];

let wordIndex = 0;

function changeText() {
    document.getElementById("typing").textContent = words[wordIndex];
    wordIndex = (wordIndex + 1) % words.length;
}

changeText();
setInterval(changeText, 2000);
document.getElementById("typing").textContent = "AI & ML Student";
function topFunction(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}
const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});
const textArray = [
    "AI & ML Student",
    "Web Developer",
    "Python Programmer",
    "Data analytics Enthusiast"
];

let index = 0;

const typingElement = document.getElementById("typing");

if (typingElement) {

    typingElement.textContent = textArray[0];

    setInterval(() => {

        index++;

        if (index >= textArray.length) {
            index = 0;
        }

        typingElement.textContent = textArray[index];

    }, 2000);

}
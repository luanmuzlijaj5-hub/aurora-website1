// ===== Elemente =====
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");

const yes1 = document.getElementById("yes1");
const no1 = document.getElementById("no1");

const continueBtn = document.getElementById("continueBtn");

const yes2 = document.getElementById("yes2");
const no2 = document.getElementById("no2");

const planBtn = document.getElementById("planBtn");
const surpriseBtn = document.getElementById("surpriseBtn");

const letterText = document.getElementById("letterText");
const finalTitle = document.getElementById("finalTitle");
const finalText = document.getElementById("finalText");

// ===== Brief =====
const message = `Du siehst nicht einfach wunderschön aus. Du bist wie etwas, das sich jeder Erklärung entzieht. Je länger ich dich ansehe, desto weniger finde ich Worte – und gerade dieses Verstummen kommt der Wahrheit am nächsten.

Deine Schönheit drängt sich nicht auf. Sie geschieht einfach. Leise. Unaufhaltsam. Als hätte die Welt für einen flüchtigen Augenblick beschlossen, vollkommen zu sein.

Es ist seltsam, wie ein einziger Blick von dir genügt, um die Unruhe in mir zum Schweigen zu bringen. Als würde alles Überflüssige verschwinden und nur das Wesentliche bleiben.

Vielleicht ist Schönheit genau das: etwas, das man nicht besitzen, nicht beschreiben und nicht festhalten kann. Man kann ihr nur begegnen. Und ich glaube, ich bin ihr in dir begegnet.

Ich möchte nicht der Held deiner Geschichte sein. Ich möchte einfach jemand sein, bei dem du nie das Gefühl hast, dich verstellen zu müssen.

Wenn irgendwann der Tag kommt, an dem deine Angst ein kleines bisschen leiser geworden ist, hoffe ich, dass du erkennst, dass ich nie gegen deine Mauern gekämpft habe. Ich habe nur geduldig vor ihnen gewartet.

Für mich fühlt es sich einfach nach dir an. ❤️`;

// ===== NO Buttons =====
function moveButton(button){

    const maxX = window.innerWidth - 170;
    const maxY = window.innerHeight - 90;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    button.style.position = "fixed";
    button.style.left = x + "px";
    button.style.top = y + "px";
}

no1.addEventListener("mouseenter", () => moveButton(no1));
no2.addEventListener("mouseenter", () => moveButton(no2));

// ===== Erste Frage =====
yes1.addEventListener("click", () => {

    page1.classList.add("hidden");
    page2.classList.remove("hidden");

    letterText.innerHTML = "";

    let i = 0;

    function typeWriter(){

        if(i < message.length){

            letterText.innerHTML += message.charAt(i);

            i++;

            setTimeout(typeWriter,15);

        }

    }

    typeWriter();

});// ===== Continue =====
continueBtn.addEventListener("click", () => {

    page2.classList.add("hidden");
    page3.classList.remove("hidden");

});

// ===== Zweite Frage =====
yes2.addEventListener("click", () => {

    page3.classList.add("hidden");
    page4.classList.remove("hidden");

});

// ===== Abschluss =====
planBtn.addEventListener("click", () => {

    page4.classList.add("hidden");
    page5.classList.remove("hidden");

    finalTitle.innerHTML = "Perfect ❤️";

    finalText.innerHTML =
    "Then let's plan our Saturday together. I honestly can't wait to spend the day with you. 🌻";

});

surpriseBtn.addEventListener("click", () => {

    page4.classList.add("hidden");
    page5.classList.remove("hidden");

    finalTitle.innerHTML = "Perfect ❤️";

    finalText.innerHTML =
    "Then don't ask too many questions... Just be ready on Saturday. I'll take care of the rest. 🌻";

});
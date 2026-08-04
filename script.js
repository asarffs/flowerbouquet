const input = document.getElementById("nameInput");
const generateBtn = document.getElementById("generateBtn");
const flowers = document.getElementById("flowers");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");


// Flower choices
// Alternates between blue lilies and lavender lilacs
const flowerTypes = [
    "🌸", // lily placeholder
    "🪻"  // lilac placeholder
];


function createBouquet() {

    flowers.innerHTML = "";

    let text = input.value.trim();

    if (!text) {
        text = "FLOWER";
    }


    let letters = text.toUpperCase().split("");


    letters.forEach((letter, index) => {

        const flower = document.createElement("div");

        flower.className = "flower";


        // Alternate flowers based on letters
        let type =
            flowerTypes[
                (letter.charCodeAt(0) + index) %
                flowerTypes.length
            ];


        flower.textContent = type;


        // Bouquet arrangement
        let angle =
            (index - letters.length / 2) * 12;


        let x =
            50 +
            (index - letters.length / 2) * 8;


        let y =
            30 +
            Math.abs(index - letters.length / 2) * 3;


        flower.style.left = x + "%";
        flower.style.top = y + "%";


        flower.style.transform =
            `rotate(${angle}deg)`;


        flower.style.animationDelay =
            `${index * .12}s`;


        flowers.appendChild(flower);

    });

}



generateBtn.addEventListener(
    "click",
    createBouquet
);



input.addEventListener(
    "keydown",
    function(event){

        if(event.key === "Enter"){
            createBouquet();
        }

    }
);



clearBtn.addEventListener(
    "click",
    function(){

        flowers.innerHTML="";
        input.value="";

    }
);



// Download feature
downloadBtn.addEventListener(
    "click",
    function(){

        alert(
        "Download feature will be added after the flower artwork file is added!"
        );

    }
);

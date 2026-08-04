const input = document.getElementById("nameInput");
const generateBtn = document.getElementById("generateBtn");
const flowers = document.getElementById("flowers");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");


// Your custom flowers
const flowerTypes = [
    "assets/blue-lily.svg",
    "assets/lavender-lilac.svg"
];


function createBouquet() {

    flowers.innerHTML = "";

    let text = input.value.trim();

    if (!text) {
        text = "FLOWER";
    }


    let letters = text.toUpperCase().split("");


    letters.forEach((letter, index) => {

        const flower = document.createElement("img");

        flower.className = "flower";

        // Pick flower based on letter
        let flowerImage =
            flowerTypes[
                (letter.charCodeAt(0) + index) %
                flowerTypes.length
            ];


        flower.src = flowerImage;


        // Arrange bouquet shape

        let center =
            letters.length / 2;


        let x =
            50 +
            (index - center) * 10;


        let y =
            25 +
            Math.abs(index - center) * 6;


        flower.style.left = x + "%";
        flower.style.top = y + "%";


        flower.style.width =
            "90px";


        flower.style.animationDelay =
            `${index * .15}s`;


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

        flowers.innerHTML = "";
        input.value = "";

    }
);



downloadBtn.addEventListener(
    "click",
    function(){

        alert(
        "PNG download will be added in the next update!"
        );

    }
);

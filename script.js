const star =
document.getElementById("star");

const stageName =
document.getElementById("stage-name");

const temp =
document.getElementById("temp");

const time =
document.getElementById("time");

const description =
document.getElementById("description");

const fusionAnimation =
document.getElementById(
    "fusion-animation"
);

const fusionText =
document.getElementById(
    "fusion-text"
);


let index = 0;


function createFusion(stage){

    fusionAnimation.innerHTML = "";

    let particles = [];

    let fusionResult = "";

    let particleLabel = "";

    let particleColor = "";


    if(stage === "Main Sequence"){

        fusionText.innerText =
        "수소 핵융합 : 4H → He + Energy";

        particleLabel = "H";

        particleColor = "#44aaff";

        fusionResult = "He";
    }

    else if(stage === "Red Giant"){

        fusionText.innerText =
        "헬륨 핵융합 : 3He → C";

        particleLabel = "He";

        particleColor = "#ff8844";

        fusionResult = "C";
    }

    else if(stage === "Blue Supergiant"){

        fusionText.innerText =
        "중원소 핵융합";

        particleLabel = "C";

        particleColor = "#aa66ff";

        fusionResult = "Fe";
    }

    else if(stage === "Red Supergiant"){

    fusionText.innerText =
    "탄소/산소/규소 핵융합";
    }

    else if(stage === "Neutron Star"){

    fusionText.innerText =
    "핵융합 종료";
    }
       
    else{

        fusionText.innerText =
        "핵융합 없음";

        return;
    }


    for(let i=0; i<6; i++){

        const p =
        document.createElement("div");

        p.className = "particle";

        p.innerText =
        particleLabel;

        p.style.background =
        particleColor;

        p.style.left =
        Math.random()*250 + "px";

        p.style.top =
        Math.random()*180 + "px";

        fusionAnimation.appendChild(p);

        particles.push(p);
    }


    particles.forEach((p)=>{

        setInterval(()=>{

            const x =
            Math.random()*250;

            const y =
            Math.random()*180;

            p.style.left =
            x + "px";

            p.style.top =
            y + "px";

        },1000);
    });


    setTimeout(()=>{

        fusionAnimation.innerHTML = "";

        const result =
        document.createElement("div");

        result.className =
        "particle";

        result.innerText =
        fusionResult;

        result.style.background =
        "#ffff66";

        result.style.color =
        "black";

        result.style.width =
        "70px";

        result.style.height =
        "70px";

        result.style.left =
        "120px";

        result.style.top =
        "80px";

        fusionAnimation.appendChild(result);

    },5000);
}


function updateStage(){

    const current =
    stages[index];

    star.style.width =
    current.size + "px";

    star.style.height =
    current.size + "px";

    star.style.background =
    current.color;

    star.style.boxShadow =
    `0 0 60px ${current.color}`;

    stageName.innerText =
    current.name;

    temp.innerText =
    "표면온도 : " + current.temp;

    time.innerText =
    "진입 시점 : " + current.time;

    description.innerText =
    current.description;


    createFusion(
        current.name
    );


    index++;

    if(index >= stages.length){

        index = 0;
    }
}


updateStage();


setInterval(

    updateStage,

    7000
);
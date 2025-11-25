// const cont = document.querySelector(".container");

// const careers = ['Frontend Developer','Backend Developer']

// let careerindx=0;
// let charidx=1;

// updateText()
// function updateText(){
//     cont.innerHTML=`<h1>${careers[careerindx].slice(0,charidx)}</h1>`
//     charidx++;
//     if(charidx===careers[careerindx].length+1)
//     {
//         careerindx++;
//         charidx=1;
//     }
//     if(careerindx==careers.length)
//     careerindx=0;
//     setTimeout(updateText, 300);
// }


const cont = document.querySelector(".container");

const careers = ['Frontend Developer', 'Backend Developer'];

let careerIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    let currentText = careers[careerIndex];
    
    cont.innerHTML = `<h1>${currentText.substring(0, charIndex)}</h1>`;

    if (!isDeleting) {
        charIndex++;
        if (charIndex > currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000); // delay before deleting
            return;
        }
    } else {
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            careerIndex = (careerIndex + 1) % careers.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 100 : 200);
}

typeEffect();


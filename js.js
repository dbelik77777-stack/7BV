let hell = document.querySelector(".hell")
let liba = document.querySelector(".liba")
let Gold1 = document.querySelector(".golden1")
let Gold2 = document.querySelector(".golden2")
let Gold3 = document.querySelector(".golden3")
let clown1 = document.querySelector(".clown1")
let clown2 = document.querySelector(".clown2")
let clown3 = document.querySelector(".clown3")
let kostia1 = document.querySelector(".kostia1")
let kostia2 = document.querySelector(".kostia2")
let kostia3 = document.querySelector(".kostia3")
let ash = document.querySelector(".ash")
let smile = document.querySelector(".smile")
let namish = document.querySelector(".namish")
 let alertik = document.createElement("div")
 let body = document.querySelector("body")


let firstClickfish = false
let kostiashevilis = false

function libaanim() {
    if (firstClickfish == false) {
        Gold1.style.transform = "translateX(200px)"
        Gold2.style.transform = "translateX(300px)"
        Gold3.style.transform = "translateX(600px)"
        clown1.style.transform = "translateX(-300px)"
        clown2.style.transform = "translateX(-400px)"
        clown3.style.transform = "translateX(-800px)"
        firstClickfish = true
    }else{
        Gold1.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        Gold2.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        Gold3.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        clown1.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        clown2.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        clown3.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        
        firstClickfish = false
    }
}

liba.onclick = libaanim

function kostiaanim(){
if(kostiashevilis == false){
        kostia1.style.transform = "translateX(-900px)"
        kostia2.style.transform = "translateX(-200px)"
        kostia3.style.transform = "translateX(-800px)" 
        kostiashevilis = true
}else{
        kostia1.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        kostia2.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        kostia3.style.transform = "translateX(0px) rotate3d(1, -100, 1, 180deg)"
        kostiashevilis = false
}
}

hell.onclick = kostiaanim




ash.oninput=function(){
       if(ash.value === "привіт"){
smile.src="img/smile/hello.gif"
smile.style.width="250px"
    }else{
        smile.src="img/smile/durr.gif"
        smile.style.width="200px"
    }

           if(ash.value === "я гарна?"){
smile.src="img/smile/с цветком.png"
smile.style.width="250px"
    }

           if(ash.value === "як в тебе справи?"){
smile.src="img/smile/лайк.png"
    }

           if(ash.value === "скільки буде 1+1?"){
smile.src="img/smile/не знаю.png"
smile.style.width="250px"

    }

               if(ash.value === "скільки буде 6+7?"){
smile.src="img/smile/67.png"
smile.style.width="250px"

    }

               if(ash.value === "в мене є чипси"){
smile.src="img/smile/скала.png"
smile.style.width="250px"

    }

               if(ash.value === "maxim"){
smile.src="img/smile/maxim.png"
    }
    

                   if(ash.value === "мальвина"){
smile.src="img/однакласники/мальвина.jpg"
    }

                       if(ash.value === "катя"){
smile.src="img/однакласники/катя.png"
    }

                       if(ash.value === "карина"){
smile.src="img/однакласники/карина.png"
    }

                       if(ash.value === "софия"){
smile.src="img/однакласники/софия.png"
    }

                       if(ash.value === "єва"){
smile.src="img/однакласники/єва.png"
    }

                       if(ash.value === "ангилина"){
smile.src="img/однакласники/ангелина.png"
    }

                       if(ash.value === "самира"){
smile.src="img/однакласники/самира.png"
    }

                       if(ash.value === "габи"){
smile.src="img/однакласники/габи.png"
    }

                       if(ash.value === "амелия"){
smile.src="img/однакласники/амелия.png"
    }

                       if(ash.value === "ксюша"){
smile.src="img/однакласники/ксюша.webp"
    }

                       if(ash.value === "настя"){
smile.src="img/однакласники/настя.webp"
    }

                       if(ash.value === "маша"){
smile.src="img/однакласники/маша.webp"
    }

                           if(ash.value === "ванеса"){
smile.src="img/однакласники/Vanessa.webp"
    }

                           if(ash.value === "савин"){
smile.src="img/однакласники/савин.png"
    }

                           if(ash.value === "артем"){
smile.src="img/однакласники/артем.png"
    }

                           if(ash.value === "ваня"){
smile.src="img/однакласники/ваня.png"
    }

                           if(ash.value === "веня"){
smile.src="img/однакласники/веня.png"
    }

                           if(ash.value === "глеб"){
smile.src="img/однакласники/глеб.png"
    }
}

// function alert(){
   
//     alertik.classList.add('alertik')
//     body.prepend(alertik)
//     alertik.innerHTML= `
//      <h1>gg</h1>
//      <button class="delet">Ok</button>
//     `
//     document.querySelector(".delet").onclick = deleteAlert
// }

// document.querySelector('.namish').onclick = alert;

// function deleteAlert(){
// alertik.remove(alertik)  
// }
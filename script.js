let butoaneOm=document.querySelector(".butoane_om")
let humanScore=document.getElementById("human_score")
let egalitate=document.getElementById("egalitate")
let aiScore=document.getElementById("ai_score")
let restart=document.getElementById("restart")
let afisare=document.getElementById("container_round")
let dreapta=document.getElementById("container_right")
let stanga=document.getElementById("container_left")
let butoaneAi=document.getElementById("butoane_ai")
let egalitate_scor=0
let ai_score=0
let human_score=0
let count=1

restart.addEventListener("click", () =>{
    human_score=0
    humanScore.innerHTML=0
    egalitate_scor=0
    egalitate.innerHTML=0
    ai_score=0
    aiScore.innerHTML=0
    afisare.innerHTML=""
    count=1
})
butoaneOm.addEventListener("click", (event) =>{
    let player=event.target.id
    if (!player) return
    const ai=Math.floor(Math.random()*3)
    
    if (player==="rock"){
        player=0
    }
    else if(player==="paper"){
        player=1
    }
    else if(player==="scissors"){
        player=2
    }
    console.log(player,ai)
    if (player===ai){
        console.log("egalitate")
        egalitate_scor++
        egalitate.textContent=egalitate_scor
        butoaneAi.style.display="none"
        butoaneOm.style.display="none"
        dreapta.style.backgroundColor="rgb(202, 202, 60)"
        stanga.style.backgroundColor="rgb(202, 202, 60)"
        aiScore.textContent="TIE"
        humanScore.textContent="TIE"
        setTimeout(() => {
            butoaneAi.style.display="flex"
            butoaneOm.style.display="flex"
            dreapta.style.backgroundColor="var(--color-ai)"
            stanga.style.backgroundColor="var(--color-player)"
            aiScore.textContent=ai_score
            humanScore.textContent=human_score
            humanScore.style.fontSize="140px"
            aiScore.style.fontSize="140px"
        }, 2000);
    }
    else if (player===0 && ai===1 || player===1 && ai===2 || player===2 && ai===0){
        console.log("Ai a castigat")
        ai_score++
        aiScore.textContent=ai_score
        butoaneAi.style.display="none"
        butoaneOm.style.display="none"
        dreapta.style.backgroundColor="green"
        stanga.style.backgroundColor="red"
        aiScore.textContent="WIN"
        humanScore.textContent="LOSE"
        humanScore.style.fontSize="5rem"
        aiScore.style.fontSize="5rem"
        setTimeout(() => {
            butoaneAi.style.display="flex"
            butoaneOm.style.display="flex"
            dreapta.style.backgroundColor="var(--color-ai)"
            stanga.style.backgroundColor="var(--color-player)"
            aiScore.textContent=ai_score
            humanScore.textContent=human_score
            humanScore.style.fontSize="140px"
            aiScore.style.fontSize="140px"
        }, 2000);
    }
    else{
        console.log("Jucatorul a castigat")
        human_score++
        humanScore.textContent=human_score
        butoaneAi.style.display="none"
        butoaneOm.style.display="none"
        stanga.style.backgroundColor="green"
        dreapta.style.backgroundColor="red"
        aiScore.textContent="LOSE"
        humanScore.textContent="WIN"
        humanScore.style.fontSize="5rem"
        aiScore.style.fontSize="5rem"
        setTimeout(() => {
            butoaneAi.style.display="flex"
            butoaneOm.style.display="flex"
            dreapta.style.backgroundColor="var(--color-ai)"
            stanga.style.backgroundColor="var(--color-player)"
            aiScore.textContent=ai_score
            humanScore.textContent=human_score
            humanScore.style.fontSize="140px"
            aiScore.style.fontSize="140px"
        }, 2000);
    }
    let divRunda=document.createElement("div")
    let pMic1=document.createElement("img")
    let pMicCentru2=document.createElement("p")
    let pMic3=document.createElement("img")
    pMic1.className="peuri"
    pMic3.className="peuri"
    divRunda.id="div_urias"
    if (player===0){
        pMic1.src="/Proiect 2/images/rock.png"
    }
    else if (player===1){
        pMic1.src="/Proiect 2/images/file.png"
    }
    else if (player===2){
        pMic1.src="/Proiect 2/images/scissors.png"
    }
    if (ai===0){
        pMic3.src="/Proiect 2/images/rock.png"
    }
    else if (ai===1){
        pMic3.src="/Proiect 2/images/file.png"
    }
    else if (ai===2){
        pMic3.src="/Proiect 2/images/scissors.png"
    }
    pMicCentru2.textContent=`Round ${count}`
    count++
    divRunda.append(pMic1,pMicCentru2,pMic3)
    afisare.appendChild(divRunda)
})
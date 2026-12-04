const guides={
    dick : {title: "Dick Grayson", text: "Start with..."},
    wally : {title: "Wally West", text: "Start with..."},
    titans: {title: "The Teen Titans", text: "Start with..."},
}


const popup = document.querySelector("#pop-up")
const buttons = document.querySelectorAll(".guide-btn")
const closeBtn = document.querySelector("#closeBtn")

buttons.forEach(function(btn){
    btn.addEventListener("click",()=>{

        const guide = guides[btn.dataset.hero]

        document.getElementById("popupTitle").textContent = guide.title
         document.getElementById("popupText").textContent = guide.text
             popup.classList.add("open")
    })


})

closeBtn.addEventListener("click",() =>{
    popup.classList.remove("open")
})
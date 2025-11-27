let btn = document.querySelector("button")
let cls = document.querySelector(".close")

btn.onclick = function() {
    let menu = document.querySelector(".nav")
    menu.classList.add("display")
}

cls.onclick = function(){
    let menu = document.querySelector(".nav")
    menu.classList.remove("display")
}

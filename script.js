const navbarMenu = document.querySelector("#navbar_menu_svg")
const navbar = document.querySelector("#navbar")
const wel_box = document.querySelector("#wel_box")
const wel_box_wel_txt = document.querySelector("#wel_txt")
const cerNone = "(Put mouse there to watch more)...."

let cer1 = document.querySelector("#cer1")
let cer2 = document.querySelector("#cer2")
let cer3 = document.querySelector("#cer3")
let cer4 = document.querySelector("#cer4")

let cer1_txt = document.querySelector("#cer1_txt")
let cer2_txt = document.querySelector("#cer2_txt")
let cer3_txt = document.querySelector("#cer3_txt")
let cer4_txt = document.querySelector("#cer4_txt")

let is_click_menu_bar = false
let many_entering_count = 0

fetch("Data.json")
  .then((response) => {
    console.log(response); 
    return response.text()})
  .then((text) => {
    const data = JSON.parse(text);


console.log("click!")

ran_word_in = [
            "Yeah, just click me already",
            "JUST CLICK ALREADY!!!",
            "Wait for???"]

ran_word_out = [
            "Hmphhh! I'm not like your either",
            "Huh! why are not click me",
            "just go away Hmph!",
            "GO AWAYYY!"]
     

wel_box.addEventListener("mouseenter",() => {
    many_entering_count++
    if (many_entering_count>3){
        wel_box_wel_txt.textContent = ran_word_in[Math.floor(Math.random()*ran_word_in.length)]
    }
    else{
        wel_box_wel_txt.textContent = wel_box_wel_txt.textContent+"."
    }
})
wel_box.addEventListener("mouseleave",() => {
    if (many_entering_count>3){
        wel_box_wel_txt.textContent = ran_word_out[Math.floor(Math.random()*ran_word_out.length)]
    }
})
wel_box.addEventListener("click",() => {
    wel_box_wel_txt.textContent = "yeppeeee!"
})

document.querySelectorAll(".me_box").forEach((box) => {
    const img = box.querySelector("img")
    box.addEventListener("mouseenter", () => {
        img.src = `./asset/me/${img.id}.png`
    })
    box.addEventListener("mouseleave", () => {
        img.src = `./asset/me/${img.id}_pixel.png`
    })
})

cer1.addEventListener("mouseenter",() =>{
    cer1_txt.textContent = data.cer1
    cer1_txt.classList.add("textHighlight")
})
cer1.addEventListener("mouseleave",() =>{
    cer1_txt.textContent = cerNone
    cer1_txt.classList.remove("textHighlight")
});

cer2.addEventListener("mouseenter",() =>{
    cer2_txt.textContent = data.cer2
    cer2_txt.classList.add("textHighlight")
})
cer2.addEventListener("mouseleave",() =>{
    cer2_txt.textContent = cerNone
    cer2_txt.classList.remove("textHighlight")
});

cer3.addEventListener("mouseenter",() =>{
    cer3_txt.textContent = data.cer3
    cer3_txt.classList.add("textHighlight")
})
cer3.addEventListener("mouseleave",() =>{
    cer3_txt.textContent = cerNone
    cer3_txt.classList.remove("textHighlight")
});

cer4.addEventListener("mouseenter",() =>{
    cer4_txt.textContent = data.cer4
    cer4_txt.classList.add("textHighlight")
})
cer4.addEventListener("mouseleave",() =>{
    cer4_txt.textContent = cerNone
    cer4_txt.classList.remove("textHighlight")
});

});
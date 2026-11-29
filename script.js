const navbarMenu = document.querySelector("#navbar_menu_svg")
const navbar = document.querySelector("#navbar")
const wel_box = document.querySelector("#wel_box")
const wel_box_wel_txt = document.querySelector("#wel_txt")
const pic_of_me = document.querySelector("#Pic_of_me")
const cerNone = "(Put mouse there to watch more)...."
let is_click_menu_bar = false
let many_entering_count = 0

ran_word_in = [
            "Yeah, just click me already",
            "JUST CLICK ALREADY!!!",
            "Wait for???"]

ran_word_out = [
            "Hmphhh! click already",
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

for (let i = 1; i <= 5; i++) {
    const chibi_image = document.querySelector(`#chibi_image${i}`)
    const animation_chibi = document.querySelector(`#animation_chibi_${i}`)
    animation_chibi.addEventListener("mouseenter", () => {
        chibi_image.src = chibi_image.src.replace(".png", ".gif")
    })
    animation_chibi.addEventListener("mouseleave", () => {
        chibi_image.src = chibi_image.src.replace(".gif", ".png")
    })
}

fetch("./Data_storage/Me.json")
  .then((response) => response.json())
  .then((photos) => {

    photos.forEach(({ des, url }) => {
        pic_of_me.innerHTML += `
            <div class="Picbox">
                <img class="Picframe" src="${url}" alt="${des}">
                <h4>${des}</h4>
            </div>`
        pic_of_me.addEventListener("wheel", (event) => {
            event.preventDefault()                  // ไม่ให้เลื่อนขึ้นลง
            pic_of_me.scrollLeft += event.deltaY**1.25    // เลื่อนกล่องรูปไปซ้ายขวา
            }, { passive: false })
    })
})// ./Data_storage/Me.json close

fetch("./Data_storage/Data.json")
  .then((response) => {
    console.log(response); 
    return response.text()})
  .then((text) => {
    const data = JSON.parse(text);

    for (let i = 1; i <= 4; i++) {
        const cer = document.querySelector(`#cer${i}`)
        const cer_txt = document.querySelector(`#cer${i}_txt`)

        cer.addEventListener("mouseenter", () => {
            cer_txt.textContent = data[`cer${i}`]
            cer_txt.classList.add("textHighlight")
        })
        cer.addEventListener("mouseleave", () => {
            cer_txt.textContent = cerNone
            cer_txt.classList.remove("textHighlight")
        })
    }
}); // ./Data_storage/Data.json close


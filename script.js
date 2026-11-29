// all variable
const navbarMenu = document.querySelector("#navbar_menu_svg")
const navbar = document.querySelector("#navbar")
const wel_box = document.querySelector("#wel_box")
const wel_box_wel_txt = document.querySelector("#wel_txt")
const pic_of_me = document.querySelector("#Pic_of_me")
const certificateContainer = document.querySelector(".certificate_container")
const cerNone = "(Click there to watch more)...."
const menuLinks = document.querySelectorAll(".navbar_menu")
let is_click_menu_bar = false
let many_entering_count = 0
// random array
ran_word_in = [
            "Yeah, just click me already",
            "JUST CLICK ALREADY!!!",
            "Wait for???"]

ran_word_out = [
            "Hmphhh! click already",
            "Huh! why are not click me",
            "just go away Hmph!",
            "GO AWAYYY!"]
// navbar position
function updateNavbar() {
    let current = menuLinks[0]

    menuLinks.forEach((link) => {
        const target = document.querySelector(link.getAttribute("href"))
        if (target && target.getBoundingClientRect().top <= 150) {
            current = link
        }
    })
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
        current = menuLinks[menuLinks.length - 1]
    }

    menuLinks.forEach((link) => {
        link.classList.toggle("active", link === current)
    })
}
window.addEventListener("scroll", updateNavbar)
updateNavbar()
// welcome box text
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
// pixel to png
document.querySelectorAll(".me_box").forEach((box) => {
    const img = box.querySelector("img")
    box.addEventListener("mouseenter", () => {
        img.src = `./asset/me/${img.id}.png`
    })
    box.addEventListener("mouseleave", () => {
        img.src = `./asset/me/${img.id}_pixel.png`
    })
})
// chibi animate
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
// About me picture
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
            event.preventDefault()                  // make it can't scroll down
            pic_of_me.scrollLeft += event.deltaY*4    // make it scroll left-rigth
            }, { passive: false })
    })
})// ./Data_storage/Me.json close

fetch("./Data_storage/Data.json")
  .then((response) => response.json())
  .then((data) => {
    data.forEach(({ name, main_pic_url }) => {
        certificateContainer.insertAdjacentHTML("beforeend", `
            <div class="cer_container">
                <img class="Picframe2" src="${main_pic_url}" alt="${name}">
                <div>
                    <h4 class="cer_name">${name}</h4>
                    <p>${cerNone}</p>
                </div>
            </div>
            <br>`)
    })

    document.querySelectorAll(".cer_container").forEach((cer, index) => {
        const cerName = cer.querySelector(".cer_name")
        cer.addEventListener("mouseenter", () => {
            cerName.classList.add("textHighlight")
        })
        cer.addEventListener("mouseleave", () => {
            cerName.classList.remove("textHighlight")
        })
        cer.addEventListener("click", () => {
            window.location.href = `./page/page2.html?id=${index}`
        })
    })
    if (window.location.hash === "#certificate_line") {
        document.querySelector("#certificate_line").scrollIntoView()
    }
    updateNavbar()
  }) // ./Data_storage/Data.json close


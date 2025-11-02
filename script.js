// Модальное окно
let modal = document.querySelector('.modal_position')

function open_modal() {
    modal.classList.add('active')
}

function close_func() {
    modal.classList.remove('active')
}

// Получаем изменеие header
let element = document.querySelector('.head')
window.addEventListener('scroll', head)

function head() {
    element.classList.add('opacity')
}
// Слайдер на первой странице
const imgs = [
    'img/sect_one/slide1.jfif',
    'img/sect_one/slide2.jfif',
    'img/sect_one/slide3.jfif'
]
const sect_one_slider = document.querySelector('.slide_img')
let img_index = 0
show_img()


function show_img() {
    if (img_index < 0) {
        img_index = imgs.length - 1
    }
    if (img_index >= imgs.length) {
        img_index = 0
    }
    sect_one_slider.innerHTML = `<img src="${imgs[img_index]}" class="slide_img fade">`
    img_index += 1

    // меняющиеся цифры
    document.getElementById('slide_num').innerHTML = `0${img_index}/03`

    // setTimeout(show_img, 3000)
    // dot_slide()
}

// Точки
const dots = document.querySelector('.dots')
let output_data = ''
for (let i = 0; i < imgs.length; i++) {
    output_data += `<p class="dot_p" onclick="dot_slide(${i})"></p>`
}
dots.innerHTML = output_data

dot_slide(img_index)

function dot_slide(n) {
    const dot = document.querySelectorAll('.dot_p')
    for (let i = 0; i < dot.length; i++) {
        dot[i].classList.remove('active')
    }
    dot[n].classList.add('active')
    img_index = n
    show_img()
        // console.log(img_index)
        // setTimeout(dot_slide, 3000)
}

// В 6й секции замена карточки
function activation() {
    let man1 = document.querySelector('.hum1')
    let man2 = document.querySelector('.hum2')
    man1.classList.add('none')
    man2.classList.remove('none')
}

function disactivation() {
    let man1 = document.querySelector('.hum1')
    let man2 = document.querySelector('.hum2')
    man1.classList.remove('none')
    man2.classList.add('none')
}


// -----------------------------Слайдер в магазине коптеров
const drons = [
    'img/drons/drone1.png',
    'img/drons/drone2.png',
    'img/drons/drone3.png',
    'img/drons/drone4.png',
    'img/drons/drone5.png',
    'img/drons/drone6.png'
]
const names = [
    "DJI Mavic Mini – Drone",
    "Potensic T25 GPS Drone",
    "Akamino S6 WiFi FPV Drone",
    "40Mins Flight Time Drone Quadcopter",
    "DJI Mavic 2 Pro Drone Quadcopter",
    "Holy Stone HS720 Foldable GPS Drone"
]
const description = [
    "Lorem ipsum dolor sit amet,consectetur adipiscing elit. Vestibulum sagittis orci ac odio dictum tincidunt. Donec ut metus leo. Class"
]
const price = {
    1: ['&845-&123'],
    2: ['&65-&31'],
    3: ['&3-&2'],
    4: ['&15'],
    5: ['&25'],
    6: ['&45-&35']
}
const drons_div = document.querySelector('.sec_seven')
let drone_indx = 0
slide_drons()

function slide_drons() {
    if (drone_indx < 0) {
        drone_indx = drons.length - 1
    }
    if (drone_indx >= drons.length) {
        drone_indx = 0
    }

    drons_div.innerHTML = `<div class="sec_sev animation">
    
        <div class="drone_dots">
                                
        </div>
        <div class="drone_imgs">
        <img src="${drons[drone_indx]}" alt="#"></div>
        <div class="drone_content">
        <h1>${names[drone_indx]}</h1>
    
            <p class="drone_p">${description[0]}</p>
            <div class="drone_price">
                <h2>${price[drone_indx]}</h2>
            </div>
            <button class="btn">Read More</button>
        </div>
        </div> `
    drone_indx += 1
        // content_slide(drone_indx)
        // setTimeout(slide_drons, 3000)

}

// точки для коптеров
const dr_dots = document.querySelector('.drone_dots')
let dr_data = ''
for (let i = 0; i < drons.length; i++) {
    dr_data += `<p class="dr_dot" onclick="dr_slide(${i})"></p>`
}
dr_dots.innerHTML = dr_data
dr_slide(drone_indx)

function dr_slide(n) {
    const dr_dot = document.querySelectorAll('.dr_dot')
    for (let i = 0; i < dr_dot.length; i++) {
        dr_dot[i].classList.remove('active')
    }
    dr_dot[n].classList.add('active')
    drone_indx = n
    slide_drons()
    console.log(dr_dot)
}

// Замена текста
// function content_slide(drone_indx) {
//     const dr_content = document.querySelector('.drone_content')



//     if (drone_indx < 0) {
//         drone_indx = drons.length - 1
//     }
//     if (drone_indx >= drons.length) {
//         drone_indx = 0
//     }
//     let name_data = ""
//     name_data += ` 
//                 <p class="drone_p">${description[0]}</p>
//                 <div class="drone_price">

//                 </div>
//                 <button class="btn">Read More</button>`


//     dr_content.innerHTML = name_data

// }
// <div class="sec_sev animation">
// {
/* <div class="drone_dots">
                        
</div>
<div class="drone_imgs">
<img src="${drons[drone_indx]}" alt="#"></div>
<div class="drone_content">
<h1>${names[drone_indx]}</h1>

    <p class="drone_p">${description[0]}</p>
    <div class="drone_price">
        <h2>${price[drone_indx]}</h2>
    </div>
    <button class="btn">Read More</button>
</div>
</div> */
// }
// ----------------------------------------------------
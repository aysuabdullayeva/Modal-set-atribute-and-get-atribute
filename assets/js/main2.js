// set atribute and get atribute
let imgBox = document.getElementById("imgBox")
let btn = document.getElementById("btn")

let gallery = [
    "https://miro.medium.com/v2/resize:fit:1400/1*MPAPLI9TzQlvUfnsmU9giA.jpeg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGltS7eaLnghztaMiUpN4npeb_84Itu3SwmsfL-w84G5B0X3YXZHFMo7-gPDjp7x_tySQ&usqp=CAU",
]
btn.addEventListener("click", getChangeImage)

let randomGenerateIndex = () => Math.floor(Math.random() * gallery.length)

function getChangeImage() {
    // getAttribute - gedib atributu getirir
    //   setAttribute - atributun valuesini deyishdirir
    //    imgnin id-sini logda gosterir:
    // console.log(imgBox.getAttribute("id"));
    // sheklin linkini logda gosterir:
    //  console.log( imgBox.getAttribute("src"));
    imgBox.setAttribute("src", gallery[randomGenerateIndex()])
    // console.log(randomGenerateIndex());
}

setInterval(()=>{
getChangeImage()
},1000
)
let btn = document.getElementById("btn");

// ashagida yazdigimiz arrow function olduguna gore
// once function ozu yazilir daha sonra addEventListener
// elave olunur. adi functionda ise bele veziyyet yaranmir
const getOpenModal = () => {
    // console.log("rtghb");
    let modal = document.getElementById("modal");
    // modal butonuna klik etdikde logda modalin 
    // yanina active klasi gelmesi ucun:
    // modal.classList.add("block");
    //  movcud klasi silib yerine basqa text yazdirir ve 
    // ona yazilan css silinir:
    // modal.className = "block";
    modal.classList.toggle("active")
    
}
btn.addEventListener("click", getOpenModal);

// yuxarida yazilan kodlarin qisa versiyasi beledir:
// document.getElementById("btn").addEventListener("click", () => {
//     document.getElementById("modal").classList.toggle("active");
// });

document.getElementById("close").addEventListener("click", () => {
    modal.classList.remove("active")
})  
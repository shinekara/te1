// Semua halaman
const pages = document.querySelectorAll(".page");

// Semua kartu menu
const cards = document.querySelectorAll(".card[data-page]");

// Tombol kembali
const backButtons = document.querySelectorAll(".back-btn");

// Fungsi pindah halaman
function showPage(pageId){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document
        .getElementById(pageId)
        .classList.add("active");

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

// Menu utama
cards.forEach(card=>{

    card.addEventListener("click",()=>{

        const target = card.dataset.page;

        showPage(target);

    });

});

// Tombol kembali
backButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        showPage("home");

    });

});

// Google Form
document.querySelectorAll(".form-link").forEach(card=>{

    card.addEventListener("click",()=>{

        const url = card.dataset.url;

        window.open(url,"_blank");

    });

});

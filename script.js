let pravaSipka = document.querySelector(".pravaSipka");
let lavaSipka = document.querySelector(".lavaSipka");
let vsetkyKarticky = document.querySelector(".vsetkyKarticky");
let karticky = document.querySelectorAll(".karta");
let gulicky = document.querySelectorAll(".gulicky");
let num = 0;
console.log(karticky)
// Funkcia na získanie percentuálneho posunu na základe šírky okna
function getTranslatePercentage() {
    const width = window.innerWidth;
    if (width <= 560) {
        return 102.5;
    } 
    else if(width <= 930){
        return 51.35;
    }
    else {
        return 34.49;
    }
}

// Funkcia na získanie maximálneho indexu na základe šírky okna
function getMaxIndex() {
    const width = window.innerWidth;
    if (width <= 560) {
        return karticky.length - 1;
    } 
    else if(width <= 930){
        return karticky.length - 2;
    }
    else {
        return karticky.length - 3;
    }
}

// Funkčnosť kliknutia na šípku
pravaSipka.addEventListener("click", function() {
    scroll("pravo");
});

lavaSipka.addEventListener("click", function() {
    scroll("lavo");
});

// Samotná funkcia kliknutia na šípku
function scroll(smer) {
    const maxIndex = getMaxIndex();

    // Funkcia na posunutie vpravo - vlavo
    if (smer === "pravo") {
        num++;
        if (num > maxIndex) {
            num = 0;
        }
    } else {
        num--;
        if (num < 0) {
            num = maxIndex;
        }
    }

    // Posunutie po funkcii
    let percenta = getTranslatePercentage();
    vsetkyKarticky.style.transform = `translateX(-${num * percenta}%)`;
    sipkaGulicka(num);
}

// Funkcia, ktorá keď pohnem šípkou, priradí Active Class na tú guľku
function sipkaGulicka(index) {
    removeClasses();
    gulicky[index].classList.add("active");
    if (index > 0) {
        gulicky[index - 1].classList.add("halfActive");
    }
    if (index < gulicky.length - 1) {
        gulicky[index + 1].classList.add("halfActive");
    }
}

// Funkcia odstráni Classes
function removeClasses() {
    gulicky.forEach(function(jednaGulicka) {
        jednaGulicka.classList.remove("active");
        jednaGulicka.classList.remove("halfActive");
        jednaGulicka.classList.remove("disactive");
    });
}

// Funkcia načítava kartičky, keď klikám na guľky
gulicky.forEach(function(jednaGulicka, index) {
    jednaGulicka.addEventListener("click", function(event) {
        num = index;
        const maxIndex = getMaxIndex();
        if (num > maxIndex) {
            num = maxIndex;
        }
        let percenta = getTranslatePercentage();
        vsetkyKarticky.style.transform = `translateX(-${num * percenta}%)`;
        sipkaGulicka(index);
        console.log(index);
    });
});

// Pridanie funkčnosti posúvania myšou
/*let isDown = false;
let startX;
let scrollLeft;

vsetkyKarticky.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - vsetkyKarticky.offsetLeft;
    scrollLeft = vsetkyKarticky.scrollLeft;
});

vsetkyKarticky.addEventListener('mouseleave', () => {
    isDown = false;
});

vsetkyKarticky.addEventListener('mouseup', () => {
    isDown = false;
});

vsetkyKarticky.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - vsetkyKarticky.offsetLeft;
    const walk = (x - startX) * 3; // Adjust the scroll speed
    vsetkyKarticky.scrollLeft = scrollLeft - walk;
});

// Pri zmene veľkosti okna sa môže prepočítať aktuálna pozícia kartičiek
window.addEventListener('resize', () => {
    const percenta = getTranslatePercentage();
    const maxIndex = getMaxIndex();
    if (num > maxIndex) {
        num = maxIndex;
    }
    vsetkyKarticky.style.transform = `translateX(-${num * percenta}%)`;
})*/
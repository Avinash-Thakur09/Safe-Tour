

// const slider = document.querySelector(".card-slider");

// const nextBtn = document.querySelector(".next-btn");
// const prevBtn = document.querySelector(".prev-btn");

// nextBtn.addEventListener("click", () => {

//     slider.scrollLeft += 350;

// });

// prevBtn.addEventListener("click", () => {

//     slider.scrollLeft -= 350;

// });


const slider = document.querySelector(".card-slider");

const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const scrollAmount = 350;

/* NEXT */
nextBtn.addEventListener("click", () => {

    // agar last pe pahuch gaya
    if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10
    ) {

        // first pe wapas
        slider.scrollTo({
            left: 0,
            behavior: "smooth"
        });

    } else {

        // normal next
        slider.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });

    }

});


/* PREV */
prevBtn.addEventListener("click", () => {

    // agar first pe hai
    if (slider.scrollLeft <= 0) {

        // last pe jao
        slider.scrollTo({
            left: slider.scrollWidth,
            behavior: "smooth"
        });

    } else {

        // normal prev
        slider.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });

    }

});
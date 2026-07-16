// Hero Fade
window.addEventListener("load", () => {
    document.querySelector(".hero-content").classList.add("show");
});


// Scroll Reveal

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".card, .value-card, .quote, .ending")
    .forEach(el => observer.observe(el));


// Smooth Scroll

document.querySelector(".hero-btn").addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector("#letter").scrollIntoView({

        behavior: "smooth"

    });

});


// Support Button

document.querySelector(".support-btn").addEventListener("click", function (e) {

    e.preventDefault();

    alert(
`❤️ Thank You!

Agar aap bhi Freshers ke support me hain,
toh please apne CR aur apne doston se respectfully baat zaroor kariye.

Kabhi-kabhi ek chhoti si conversation hi sabse bada change laati hai.

One College ❤️ One Family`
    );

});


// Floating Hearts

document.addEventListener("click", function (e) {

    const heart = document.createElement("span");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.pointerEvents = "none";
    heart.style.fontSize = "20px";
    heart.style.zIndex = "9999";
    heart.style.transition = "all 1s ease";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform = "translateY(-80px) scale(1.8)";
        heart.style.opacity = "0";

    }, 10);

    setTimeout(() => {

        heart.remove();

    }, 1000);

});
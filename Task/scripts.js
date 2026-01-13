/* MOVING TEXT */
const menuIcon = document.querySelector(".dc-menu-icon");
    const mobileMenu = document.querySelector(".dc-mobile-menu");

    menuIcon.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });
const words = document.querySelectorAll(".moving-text span");
let currentWord = 0;

function moveWords() {
    words.forEach(w => {
        w.style.opacity = "0";
        w.style.transform = "translateY(100%)";
    });
    words[currentWord].style.opacity = "1";
    words[currentWord].style.transform = "translateY(0)";
    currentWord = (currentWord + 1) % words.length;
}
moveWords();
setInterval(moveWords, 3000);

/* CARD STACK */
document.querySelectorAll(".cards").forEach(stack => {
    const cards = stack.querySelectorAll(".card");
    let index = 0;

    function update() {
        cards.forEach((c, i) => {
            c.className = "card";
            if (i === index) c.classList.add("card--current");
            else if (i === (index + 1) % cards.length) c.classList.add("card--next");
            else c.classList.add("card--last");
        });
    }

    stack.onclick = () => {
        index = (index + 1) % cards.length;
        update();
    };
    update();
});

/* SERVICES CLICK SYSTEM */
const data = {
    paid: {
        title: "Paid",
        desc: "We help marketers get more sales leads and increase revenue. We’re a top provider of digital marketing services across all industries, at an affordable price. As a top digital marketing provider out of the best digital marketing companies in Bangalore, our services span across all industries. We help marketers get more sales leads and increase revenue at affordable rates.",
        img: "icons/Paid-Marketing.png.webp"
    },
    lead: {
        title: "Lead",
        desc: "Heads up, look forward to customers flooding in! Plan your lead generation strategy to ensure optimal results. We’re your one-stop solution for generating leads by targeting the right audience and increasing your sales.",
        img: "icons/Lead Marketing.webp"
    },
    creative: {
        title: "Creative",
        desc: "We are the trend-setters when it comes to designing your webpage, logo, templates and more! Our team of creative designers will glam up your website in the most attractive and unique manner.",
        img: "icons/Creative-Marketing.png.webp"
    },
    seo: {
        title: "SEO",
        desc: "We bring your page to the wandering eyes. Attract more traffic to your website by the method of Search Engine Optimization. SEO is one of our many areas of expertise and with our onpage and offpage services, you can improve your website’s exposure.",
        img: "icons/Seo.png.webp"
    }
};

const items = document.querySelectorAll(".service-item");
const title = document.getElementById("serviceTitle");
const desc = document.getElementById("serviceDesc");
const image = document.getElementById("serviceImage");

items.forEach(item => {
    item.onclick = () => {
        items.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        const key = item.dataset.key;
        title.textContent = data[key].title;
        desc.textContent = data[key].desc;
        image.src = data[key].img;
    };
});

/* CASE STUDY ROTATION */
const cards = document.querySelectorAll(".case-card");
let index = 2;

function rotateCards() {
    cards.forEach(card => card.classList.remove("active"));
    cards[index].classList.add("active");
    index = (index + 1) % cards.length;
}

setInterval(rotateCards, 4000);


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {
        item.classList.toggle("active");
    });
});
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {

        const item = question.parentElement;
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(el => {
            el.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

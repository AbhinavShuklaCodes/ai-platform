

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


const reveals=document.querySelectorAll(".reveal");

function reveal(){

    reveals.forEach(card=>{

        const top=card.getBoundingClientRect().top;

        const windowHeight=window.innerHeight;

        if(top<windowHeight-120){

            card.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);



const counters=document.querySelectorAll("[data-target]");

let started=false;

function counterAnimation(){

    if(started) return;

    const stats=document.querySelector(".stats");

    if(!stats) return;

    if(stats.getBoundingClientRect().top<window.innerHeight-100){

        started=true;

        counters.forEach(counter=>{

            const target=+counter.dataset.target;

            let count=0;

            const increment=target/120;

            function update(){

                count+=increment;

                if(count<target){

                    counter.innerText=Math.floor(count);

                    requestAnimationFrame(update);

                }

                else{

                    counter.innerText=target;

                }

            }

            update();

        });

    }

}
const menuBtn=document.querySelector(".menu-btn");

const mobileMenu=document.querySelector(".mobile-menu");

menuBtn.addEventListener("click",()=>{

    mobileMenu.classList.toggle("show");

});

window.addEventListener("scroll",counterAnimation);

window.addEventListener("load",counterAnimation);



document.querySelectorAll(".faq-question").forEach(question=>{

    question.addEventListener("click",()=>{

        question.parentElement.classList.toggle("active");

    });

});


const topBtn=document.querySelector(".top-btn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


const toast=document.querySelector(".toast");

const form=document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    toast.classList.add("show");

    form.reset();

    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

});


document.querySelectorAll(".price-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.innerHTML="✔ Selected";

        btn.style.background="#00d26a";

        btn.style.color="#fff";

    });

});


const demo=document.querySelector(".secondary-btn");

demo.addEventListener("click",()=>{

    toast.innerHTML="🎬 Demo Coming Soon";

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

});


const login=document.querySelector(".login-btn");

login.addEventListener("click",()=>{

    toast.innerHTML="🔐 Login Module Coming Soon";

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

});


window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    hero.style.backgroundPositionY=window.scrollY*0.4+"px";

});



const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.clientHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});



const cards=document.querySelectorAll(".feature-card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const x=e.offsetX;

        const y=e.offsetY;

        card.style.transform=`rotateX(${-(y-100)/25}deg) rotateY(${(x-150)/25}deg)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="rotateX(0deg) rotateY(0deg)";

    });

});
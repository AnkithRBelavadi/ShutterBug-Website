window.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.querySelector('.hero-scroll-wrapper');
    const slide1 = document.getElementById('slide1');
    const slide2 = document.getElementById('slide2');

    window.addEventListener('scroll', () => {
        // Calculate bounds accurately relative to top of viewport
        const wrapperTop = wrapper.getBoundingClientRect().top;
        const maxScrollHeight = wrapper.offsetHeight - window.innerHeight;
        
        // Convert current scroll depth into a clean inverse relative progress variable
        const relativeScroll = -wrapperTop;

        if (relativeScroll < 0 || relativeScroll > maxScrollHeight) return;

        const totalProgress = relativeScroll / maxScrollHeight;

        let p1, p2;

        // --- FIRST HALF OF TRACK (Progress 0% to 50%): Peel back Slide 1 ---
        if (totalProgress <= 0.5) {
            const segmentProgress = totalProgress / 0.5; 
            const xCoord = 100 - (segmentProgress * 150); 
            
            p1 = xCoord;
            p2 = xCoord + 40; 
            
            slide1.style.clipPath = `polygon(0% 0%, ${p2}% 0%, ${p1}% 100%, 0% 100%)`;
            slide2.style.clipPath = `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)`;
        } 
        // --- SECOND HALF OF TRACK (Progress 50% to 100%): Peel back Slide 2 ---
        else {
            const segmentProgress = (totalProgress - 0.5) / 0.5;
            const xCoord = 100 - (segmentProgress * 150);
            
            p1 = xCoord;
            p2 = xCoord + 40;

            slide1.style.clipPath = `polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)`;
            slide2.style.clipPath = `polygon(0% 0%, ${p2}% 0%, ${p1}% 100%, 0% 100%)`;
        }
    });
});




// Animate letters with a stagger effect when in view
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // console.log("VISIBLE:", entry.target);
            const letters = entry.target.querySelectorAll('.letter');
            letters.forEach((letter, index) => {
                // Delay each letter by 0.05s * its position
                setTimeout(() => {
                    letter.classList.add('active');
                }, index * 50); 
            });
            titleObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });


// Select all titles
const titles = document.querySelectorAll('#reveal-title');
console.log(titles)
titles.forEach(title => {
    const text = title.innerText;
    title.innerText = '';
    // console.log(text)
    text.split('').forEach((char) => {
        const letter = document.createElement('span');
        letter.classList.add('letter');
        letter.innerHTML = char === ' ' ? '&nbsp;' : char;
        title.appendChild(letter);
    });

    // Start observing this title
    titleObserver.observe(title);
});



//Animating Cards
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {

        // if visible add the show class, followed by the delay
        
        if (entry.isIntersecting) {
            // Add a slight delay for each card based on its index
            // setTimeout(function, delay_in_milliseconds); is a keyword function
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 300); 
        }
    });
}, { threshold: 0.15 });
//threshold determines, how much of element should be visible to display it

// For card reveal animation.... we inspect all the cards... 
// and call the object observer from IntersectionObserver and call the method observe
document.querySelectorAll('.work_image').forEach((card) => {
    observer.observe(card);
});










const observeForm = new IntersectionObserver((entries)=>{
    // console.log("Hitting")
    entries.forEach(entry =>{
        if (entry.isIntersecting){
            entry.target.classList.add('active-pop');
        }
    });
},{threshold:0.65});

document.querySelectorAll('.raven-form').forEach((card) => {
    // console.log("Hello")
    observeForm.observe(card);
});



const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Check if elements exist to avoid errors
if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => {
        console.log("Menu clicked!"); // Check your console for this!
        
        // Toggle the active class
        navLinks.classList.toggle('active');
        
        // Optional: Toggle the icon between 'bars' and 'X'
        menuIcon.classList.toggle('fa-xmark');
    });
}

// Close menu when a link is clicked
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
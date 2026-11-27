//  toggle icon navbar
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
	menuIcon.classList.toggle("fa-x");
	navbar.classList.toggle("active");
};

// scroll section active link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
	sections.forEach((sec) => {
		let top = window.scrollY;
		let offset = sec.offsetTop - 150;
		let height = sec.offsetHeight;
		let id = sec.getAttribute("id");

		if (top >= offset && top < offset + height) {
			navLinks.forEach((links) => {
				links.classList.remove("active");

				document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
			});
		}
	});

	// sticky navbar
	const header = document.querySelector("header");
	header.classList.toggle("sticky", window.scrollY > 100);

	// remove toggle icon navbar
	menuIcon.classList.remove(`fa-x`);
	navbar.classList.remove("active");
	// menuIcon.classList.add("fa-bars");
};

ScrollReveal({
	distance: "80px",
	duration: 2000,
	delay: 200,
});

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(".home-img, .services-container, .portfolio-box, .contact form", {
	origin: "bottom",
});
ScrollReveal().reveal(".home-contact h1, .about-img", { origin: "left" });
ScrollReveal().reveal(".home-contact p, .about-content", { origin: "right" });


const typed = new Typed(".typing", {
	strings: ['Frontend Developer', 'Web Designer', 'UI/UX engineer',  'System Engineer'],
	typeSpeed: 70,
	backSpeed: 70,
	backDelay: 70,
	loop: true,
});

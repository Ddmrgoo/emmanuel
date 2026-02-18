// Mobile menu toggle
const mobileBtn = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");

if (mobileBtn) {
	mobileBtn.addEventListener("click", () => {
		const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
		mobileBtn.setAttribute("aria-expanded", String(!expanded));
		mobileMenu.classList.toggle("hidden");
		iconOpen.classList.toggle("hidden");
		iconClose.classList.toggle("hidden");
	});
}

// Smooth scroll for anchor links (accounts for sticky header)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
	link.addEventListener("click", (e) => {
		const href = link.getAttribute("href");
		if (!href || href === "#") return;
		if (href.startsWith("#")) {
			e.preventDefault();
			const target = document.querySelector(href);
			if (target) {
				const headerOffset = 72;
				const elementPosition =
					target.getBoundingClientRect().top + window.pageYOffset;
				const offsetPosition = elementPosition - headerOffset;
				window.scrollTo({ top: offsetPosition, behavior: "smooth" });
				// close mobile menu on navigation
				if (!mobileMenu.classList.contains("hidden")) {
					mobileMenu.classList.add("hidden");
					iconOpen.classList.remove("hidden");
					iconClose.classList.add("hidden");
				}
			}
		}
	});
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact form: simple front-end validation and feedback
const form = document.getElementById("contact-form");
if (form) {
	form.addEventListener("submit", (e) => {
		e.preventDefault();
		const name = form.querySelector("#name");
		const email = form.querySelector("#email");
		const message = form.querySelector("#message");
		if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
			alert("Please complete all fields before sending.");
			return;
		}
		// For demo: show a success state
		form.reset();
		alert("Thanks! Your message has been prepared. I will reply soon.");
	});
}

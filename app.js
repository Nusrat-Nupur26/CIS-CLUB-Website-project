/**
 * DIU CIS Club - Main JavaScript File
 * Handles navigation, carousel, forms, gallery, and interactive features
 */

document.addEventListener('DOMContentLoaded', function(){
	
	/* ============================================
	   Mobile Navigation Toggle
	   ============================================ */
	(function(){
		const toggle = document.getElementById('navToggle');
		const nav = document.querySelector('.nav');
		if(!toggle || !nav) return;
		
		toggle.addEventListener('click', function(){
			const isOpen = nav.classList.toggle('open');
			toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		});
		
		// Close nav when clicking outside
		document.addEventListener('click', function(e){
			const isOpen = nav.classList.contains('open');
			if(isOpen && !nav.contains(e.target) && !toggle.contains(e.target)){
				nav.classList.remove('open');
				toggle.setAttribute('aria-expanded', 'false');
			}
		});
		
		// Close nav when clicking a link
		nav.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', function(){
				nav.classList.remove('open');
				toggle.setAttribute('aria-expanded', 'false');
			});
		});
	})();

	/* ============================================
	   Hero Carousel / Image Slider
	   ============================================ */
	(function(){
		const slides = document.querySelectorAll('.slide');
		const next = document.getElementById('nextSlide');
		const prev = document.getElementById('prevSlide');
		
		if(slides.length === 0) return;
		
		let currentIndex = 0;
		
		function showSlide(index){
			// Remove active class from all slides
			slides.forEach(slide => slide.classList.remove('active'));
			
			// Add active class to current slide
			if(slides[index]) {
				slides[index].classList.add('active');
			}
		}
		
		function nextSlide(){
			currentIndex = (currentIndex + 1) % slides.length;
			showSlide(currentIndex);
		}
		
		function prevSlide(){
			currentIndex = (currentIndex - 1 + slides.length) % slides.length;
			showSlide(currentIndex);
		}
		
		// Button event listeners
		if(next) next.addEventListener('click', nextSlide);
		if(prev) prev.addEventListener('click', prevSlide);
		
		// Auto-rotate carousel every 5 seconds
		if(slides.length > 1) {
			setInterval(nextSlide, 5000);
		}
	})();

	/* ============================================
	   Scroll to Top Button
	   ============================================ */
	(function(){
		const scrollBtn = document.getElementById('scrollTop');
		if(!scrollBtn) return;
		
		window.addEventListener('scroll', function(){
			if(window.scrollY > 300) {
				scrollBtn.classList.add('visible');
			} else {
				scrollBtn.classList.remove('visible');
			}
		});
		
		scrollBtn.addEventListener('click', function(){
			window.scrollTo({
				top: 0,
				behavior: 'smooth'
			});
		});
	})();

	/* ============================================
	   Gallery Lightbox / Modal
	   ============================================ */
	(function(){
		const lightbox = document.getElementById('lightbox');
		const lbImage = document.getElementById('lbImage');
		const lbClose = document.getElementById('lbClose');
		const galleryItems = document.querySelectorAll('.gallery-item');
		
		if(!lightbox || !lbImage) return;
		
		// Open lightbox when gallery item is clicked
		galleryItems.forEach(item => {
			item.addEventListener('click', function(){
				const imgSrc = this.getAttribute('data-src');
				const imgAlt = this.querySelector('img')?.alt || 'Gallery image';
				
				if(imgSrc) {
					lbImage.src = imgSrc;
					lbImage.alt = imgAlt;
					lightbox.setAttribute('aria-hidden', 'false');
					document.body.style.overflow = 'hidden'; // Prevent background scrolling
					
					// Focus on close button for accessibility
					if(lbClose) lbClose.focus();
				}
			});
		});
		
		// Close lightbox
		function closeLightbox(){
			lightbox.setAttribute('aria-hidden', 'true');
			document.body.style.overflow = ''; // Restore scrolling
		}
		
		if(lbClose) {
			lbClose.addEventListener('click', closeLightbox);
		}
		
		// Close when clicking outside the image
		lightbox.addEventListener('click', function(e){
			if(e.target === lightbox) {
				closeLightbox();
			}
		});
		
		// Close with Escape key
		document.addEventListener('keydown', function(e){
			if(e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') {
				closeLightbox();
			}
		});
	})();

	/* ============================================
	   Events Filter and Search
	   ============================================ */
	(function(){
		const eventsList = document.getElementById('eventsList');
		const categoryFilter = document.getElementById('eventCategory');
		const searchInput = document.getElementById('eventSearch');
		
		if(!eventsList) return;
		
		function filterEvents(){
			const category = categoryFilter ? categoryFilter.value : 'all';
			const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
			
			const events = eventsList.querySelectorAll('.event');
			let visibleCount = 0;
			
			events.forEach(event => {
				const eventCategory = event.getAttribute('data-category') || '';
				const eventText = event.textContent.toLowerCase();
				
				// Check category match
				const categoryMatch = (category === 'all' || category === eventCategory);
				
				// Check search query match
				const searchMatch = (searchQuery === '' || eventText.includes(searchQuery));
				
				// Show/hide event
				if(categoryMatch && searchMatch) {
					event.style.display = '';
					visibleCount++;
				} else {
					event.style.display = 'none';
				}
			});
			
			// Show message if no events found
			let noResultsMsg = eventsList.querySelector('.no-results');
			if(visibleCount === 0 && events.length > 0) {
				if(!noResultsMsg) {
					noResultsMsg = document.createElement('p');
					noResultsMsg.className = 'no-results';
					noResultsMsg.style.gridColumn = '1 / -1';
					noResultsMsg.style.textAlign = 'center';
					noResultsMsg.style.padding = '2rem';
					noResultsMsg.style.color = 'var(--text-secondary)';
					eventsList.appendChild(noResultsMsg);
				}
				noResultsMsg.textContent = 'No events found matching your criteria.';
			} else if(noResultsMsg) {
				noResultsMsg.remove();
			}
		}
		
		if(categoryFilter) {
			categoryFilter.addEventListener('change', filterEvents);
		}
		
		if(searchInput) {
			searchInput.addEventListener('input', filterEvents);
		}
	})();

	/* ============================================
	   Event Detail Page Loader
	   ============================================ */
	(function(){
		const params = new URLSearchParams(location.search);
		const eventId = params.get('id');
		
		if(!eventId) return;
		
		// Event data mapping
		const eventsData = {
			'1': {
				title: 'Intro to Web Development',
				meta: 'December 20, 2025 • Workshop • 2:00 PM - 5:00 PM',
				img: 'https://via.placeholder.com/800x400.png?text=Web+Development+Workshop',
				desc: 'Join us for a beginner-friendly workshop on web development fundamentals. This session will cover HTML structure, CSS styling, and JavaScript basics. Perfect for students new to web development. Hands-on coding exercises will help you build your first webpage. Bring your laptop and enthusiasm!'
			},
			'2': {
				title: 'DIU Hackathon Weekend 2026',
				meta: 'January 10-12, 2026 • Hackathon • DIU Campus',
				img: 'https://via.placeholder.com/800x400.png?text=Hackathon+Weekend',
				desc: 'Get ready for an exciting 48-hour hackathon! Form teams of 2-4 members and build innovative projects. Categories include Web Development, Mobile Apps, AI/ML, and IoT. Prizes will be awarded to the top three teams. Food and refreshments will be provided. Registration is required and spots are limited. Open to all DIU students.'
			},
			'3': {
				title: 'Industry Speaker: Cloud Careers & DevOps',
				meta: 'December 15, 2025 • Talk • 3:00 PM - 4:30 PM',
				img: 'https://via.placeholder.com/800x400.png?text=Cloud+Careers+Talk',
				desc: 'Learn about career opportunities in cloud computing and DevOps from industry professionals. This session will cover career paths, required skills, certifications, and how to get started. There will be a Q&A session at the end. Great networking opportunity!'
			},
			'4': {
				title: 'Python Programming Workshop',
				meta: 'December 25, 2025 • Workshop • 10:00 AM - 1:00 PM',
				img: 'https://via.placeholder.com/800x400.png?text=Python+Workshop',
				desc: 'Master Python programming from basics to advanced concepts. This comprehensive workshop covers Python syntax, data structures (lists, dictionaries, tuples), control flow, functions, and object-oriented programming. We\'ll also explore practical applications and best practices. Bring your laptop with Python installed!'
			},
			'5': {
				title: 'AI & Machine Learning Trends',
				meta: 'January 5, 2026 • Talk • 4:00 PM - 5:30 PM',
				img: 'https://via.placeholder.com/800x400.png?text=AI+ML+Trends',
				desc: 'Explore the latest trends in artificial intelligence and machine learning. Our guest speaker will discuss current applications, future prospects, and career opportunities in the AI field. Learn about the skills required to enter this rapidly growing industry. Interactive discussion session included.'
			},
			'6': {
				title: 'Mobile App Development with Flutter',
				meta: 'January 15, 2026 • Workshop • 2:00 PM - 6:00 PM',
				img: 'https://via.placeholder.com/800x400.png?text=Flutter+Workshop',
				desc: 'Build your first mobile app using the Flutter framework. Learn cross-platform development and create apps that work on both iOS and Android. This workshop covers Flutter basics, widgets, state management, and app deployment. Suitable for intermediate developers. Bring your laptop with Flutter SDK installed.'
			}
		};
		
		const eventData = eventsData[eventId];
		if(!eventData) return;
		
		// Update page elements
		const titleEl = document.getElementById('eventTitle');
		const metaEl = document.getElementById('eventMeta');
		const imgEl = document.getElementById('eventImage');
		const descEl = document.getElementById('eventDesc');
		
		if(titleEl) titleEl.textContent = eventData.title;
		if(metaEl) metaEl.textContent = eventData.meta;
		if(imgEl) {
			imgEl.src = eventData.img;
			imgEl.alt = eventData.title;
		}
		if(descEl) descEl.textContent = eventData.desc;
		
		// Update page title
		document.title = eventData.title + ' — DIU CIS Club';
	})();

	/* ============================================
	   Join Form Validation
	   ============================================ */
	(function(){
		const form = document.getElementById('joinForm');
		if(!form) return;
		
		const msgEl = document.getElementById('joinFormMsg');
		const nameInput = form.name;
		const emailInput = form.email;
		const gradYearInput = form.gradYear;
		const roleSelect = form.role;
		
		// Real-time validation
		if(nameInput) {
			nameInput.addEventListener('blur', function(){
				if(this.value.trim() === '') {
					this.setCustomValidity('Please enter your full name.');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		if(emailInput) {
			emailInput.addEventListener('blur', function(){
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if(!emailRegex.test(this.value.trim())) {
					this.setCustomValidity('Please enter a valid email address.');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		if(gradYearInput) {
			gradYearInput.addEventListener('blur', function(){
				const year = parseInt(this.value);
				if(this.value && (year < 2024 || year > 2035)) {
					this.setCustomValidity('Please enter a valid graduation year (2024-2035).');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		// Form submission
		form.addEventListener('submit', function(e){
			e.preventDefault();
			
			// Clear previous messages
			if(msgEl) {
				msgEl.textContent = '';
				msgEl.className = 'form-message';
			}
			
			// Validate name
			const name = nameInput ? nameInput.value.trim() : '';
			if(!name){
				showError('Please enter your full name.');
				if(nameInput) nameInput.focus();
				return;
			}
			
			// Validate email
			const email = emailInput ? emailInput.value.trim() : '';
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if(!email){
				showError('Please enter your email address.');
				if(emailInput) emailInput.focus();
				return;
			}
			if(!emailRegex.test(email)){
				showError('Please enter a valid email address.');
				if(emailInput) emailInput.focus();
				return;
			}
			
			// Validate role
			const role = roleSelect ? roleSelect.value : '';
			if(!role){
				showError('Please select your role.');
				if(roleSelect) roleSelect.focus();
				return;
			}
			
			// Validate graduation year if provided
			const gradYear = gradYearInput ? gradYearInput.value : '';
			if(gradYear){
				const year = parseInt(gradYear);
				if(isNaN(year) || year < 2024 || year > 2035){
					showError('Please enter a valid graduation year (2024-2035).');
					if(gradYearInput) gradYearInput.focus();
					return;
				}
			}
			
			// Success
			showSuccess('Thank you! Your membership application has been received. We will contact you soon via email.');
			form.reset();
		});
		
		function showError(message){
			if(msgEl) {
				msgEl.textContent = message;
				msgEl.className = 'form-message error';
			}
		}
		
		function showSuccess(message){
			if(msgEl) {
				msgEl.textContent = message;
				msgEl.className = 'form-message success';
			}
		}
	})();

	/* ============================================
	   Contact Form Validation
	   ============================================ */
	(function(){
		const form = document.getElementById('contactForm');
		if(!form) return;
		
		const msgEl = document.getElementById('contactFormMsg');
		const nameInput = form.name;
		const emailInput = form.email;
		const messageInput = form.message;
		
		// Real-time validation
		if(nameInput) {
			nameInput.addEventListener('blur', function(){
				if(this.value.trim() === '') {
					this.setCustomValidity('Please enter your name.');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		if(emailInput) {
			emailInput.addEventListener('blur', function(){
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if(!emailRegex.test(this.value.trim())) {
					this.setCustomValidity('Please enter a valid email address.');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		if(messageInput) {
			messageInput.addEventListener('blur', function(){
				const msg = this.value.trim();
				if(msg === '') {
					this.setCustomValidity('Please enter your message.');
					this.style.borderColor = 'var(--secondary)';
				} else if(msg.length < 10) {
					this.setCustomValidity('Message must be at least 10 characters long.');
					this.style.borderColor = 'var(--secondary)';
				} else {
					this.setCustomValidity('');
					this.style.borderColor = '';
				}
			});
		}
		
		// Form submission
		form.addEventListener('submit', function(e){
			e.preventDefault();
			
			// Clear previous messages
			if(msgEl) {
				msgEl.textContent = '';
				msgEl.className = 'form-message';
			}
			
			// Validate name
			const name = nameInput ? nameInput.value.trim() : '';
			if(!name){
				showError('Please enter your name.');
				if(nameInput) nameInput.focus();
				return;
			}
			
			// Validate email
			const email = emailInput ? emailInput.value.trim() : '';
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if(!email){
				showError('Please enter your email address.');
				if(emailInput) emailInput.focus();
				return;
			}
			if(!emailRegex.test(email)){
				showError('Please enter a valid email address.');
				if(emailInput) emailInput.focus();
				return;
			}
			
			// Validate message
			const message = messageInput ? messageInput.value.trim() : '';
			if(!message){
				showError('Please enter your message.');
				if(messageInput) messageInput.focus();
				return;
			}
			if(message.length < 10){
				showError('Message must be at least 10 characters long.');
				if(messageInput) messageInput.focus();
				return;
			}
			
			// Success
			showSuccess('Thank you for your message! We will get back to you as soon as possible.');
			form.reset();
		});
		
		function showError(message){
			if(msgEl) {
				msgEl.textContent = message;
				msgEl.className = 'form-message error';
			}
		}
		
		function showSuccess(message){
			if(msgEl) {
				msgEl.textContent = message;
				msgEl.className = 'form-message success';
			}
		}
	})();

});


document.addEventListener("DOMContentLoaded", function() {

    /*=============== SHOW MENU ===============*/
    const navMenu = document.getElementById('nav-menu'),
          navToggle = document.getElementById('nav-toggle'),
          navClose = document.getElementById('nav-close')

    if (navToggle && navClose && navMenu) {
        navToggle.addEventListener('click', () =>{ navMenu.classList.add('show-menu') })
        navClose.addEventListener('click', () =>{ navMenu.classList.remove('show-menu') })
    }

    /*=============== SEARCH ===============*/
    const search = document.getElementById('search'),
          searchBtn = document.getElementById('search-btn'),
          searchClose = document.getElementById('search-close')

    if (searchBtn && searchClose && search) {
        searchBtn.addEventListener('click', () =>{ search.classList.add('show-search') })
        searchClose.addEventListener('click', () =>{ search.classList.remove('show-search') })
    }

    /*=============== LOGIN (Abrir y Cerrar) ===============*/
    const login = document.getElementById('login'),
          loginBtn = document.getElementById('login-btn'),
          loginClose = document.getElementById('login-close')

    if (loginBtn && loginClose && login) {
        loginBtn.addEventListener('click', () =>{ login.classList.add('show-login') })
        loginClose.addEventListener('click', () =>{ login.classList.remove('show-login') })
    }

    /*=============== FOOTER: APERTURA Y CIERRE ===============*/
    const contactFab = document.getElementById('contactFab');
    const footerDrawer = document.getElementById('footerDrawer');
    const footerClose = document.getElementById('footerClose');
    const linkContact = document.getElementById('link-contact');

    function abrirFooter() {
        if (footerDrawer) {
            footerDrawer.style.bottom = '0'; 
            if (contactFab) {
                contactFab.style.opacity = '0';
                contactFab.style.pointerEvents = 'none';
            }
            document.body.style.overflow = 'hidden';
        }
    }

    function cerrarFooter() {
        if (footerDrawer) {
            footerDrawer.style.bottom = '-100%'; 
            if (contactFab) {
                contactFab.style.opacity = '1';
                contactFab.style.pointerEvents = 'auto';
            }
            document.body.style.overflow = '';
        }
    }

    if (contactFab) contactFab.addEventListener('click', abrirFooter);
    if (linkContact) {
        linkContact.addEventListener('click', (e) => {
            e.preventDefault();
            abrirFooter();
            if (window.innerWidth < 1024 && navMenu) navMenu.classList.remove('show-menu');
        });
    }

    if (footerClose) footerClose.addEventListener('click', cerrarFooter);
    if (footerDrawer) {
        footerDrawer.addEventListener('click', (e) => {
            if (e.target === footerDrawer) cerrarFooter();
        });
    }

    /*=============== ENVIAR FORMULARIO DE CONTACTO ===============*/
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.contact-form__button');
            const originalText = btn.textContent;
            
            const data = {
                nombre: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                mensaje: document.getElementById('contactMessage').value
            };

            btn.textContent = 'Enviando...';
            btn.style.opacity = '0.7';

            try {
                
                const response = await fetch('/cegu-group/php/contacto.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (result.status === 'success') {
                    btn.textContent = '¡Enviado!';
                    btn.style.backgroundColor = '#28a745';
                    contactForm.reset();
                } else {
                    btn.textContent = 'Error';
                    btn.style.backgroundColor = '#dc3545';
                    alert(result.message);
                }
            } catch (error) {
                console.error("Error en contacto:", error);
                btn.textContent = 'Error de red';
            }

            setTimeout(() => { 
                btn.textContent = originalText; 
                btn.style.backgroundColor = ''; 
                btn.style.opacity = '1';
            }, 3000);
        });
    }

    /*=============== LOGIN Y REGISTRO ===============*/
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const goToRegister = document.getElementById('goToRegister');
    const goToLogin = document.getElementById('goToLogin');

    if (goToRegister && loginForm && registerForm) {
        goToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'grid'; 
        });
    }

    if (goToLogin && loginForm && registerForm) {
        goToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'grid';
        });
    }

    // Enviar Registro 
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = registerForm.querySelector('.login__button');
            const originalText = btn.textContent;

            // 👇 CAPTURAMOS LOS VALORES DIRECTAMENTE
            const inputNombre = document.getElementById('registerName');
            const inputEmail = document.getElementById('registerEmail');
            const inputPassword = document.getElementById('registerPassword');

            const data = {
                nombre: inputNombre ? inputNombre.value.trim() : '',
                email: inputEmail ? inputEmail.value.trim() : '',
                password: inputPassword ? inputPassword.value.trim() : ''
            };

            // Comprobación rápida en consola (puedes borrar esto luego)
            console.log("Datos a enviar:", data);

            // Si por alguna razón el navegador no leyó los datos, avisamos
            if (!data.nombre || !data.email || !data.password) {
                alert("Por favor, llena todos los campos.");
                return; // Detiene el envío
            }

            btn.textContent = 'Registrando...';
            btn.style.opacity = '0.7';

            try {
                const response = await fetch('/cegu-group/php/registro.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (result.status === 'success') {
                    alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
                    registerForm.reset();
                    registerForm.style.display = 'none';
                    loginForm.style.display = 'grid';
                } else {
                    alert(result.message);
                }
            } catch (error) {
                console.error("Error en registro:", error);
                alert("Error al conectar con el servidor.");
            }

            btn.textContent = originalText;
            btn.style.opacity = '1';
        });
    }
    // Enviar Login (Simulado)
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Inicio de sesión exitoso. (Simulado)");
            loginForm.reset();
            if(login) login.classList.remove('show-login');
        });
    }

    /*=============== NAVEGACIÓN SUAVE ===============*/
    const linkHome = document.getElementById('link-home');
    if (linkHome) {
        linkHome.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.innerWidth < 1024 && navMenu) navMenu.classList.remove('show-menu');
        });
    }

    const linkAbout = document.getElementById('link-about');
    if (linkAbout) {
        linkAbout.addEventListener('click', (e) => {
            e.preventDefault();
            const aboutSection = document.getElementById('about');
            if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });

            setTimeout(() => {
                const mainFlipCard = document.querySelector('.flip-card');
                if (mainFlipCard) mainFlipCard.classList.add('is-flipped');
            }, 600);
            if (window.innerWidth < 1024 && navMenu) navMenu.classList.remove('show-menu');
        });
    }

    /*=============== CARRUSEL Y FLIP CARDS ===============*/
    function inicializarCarrusel() {
        const track3D = document.getElementById('carouselTrack3D');
        const carousel = document.getElementById('carousel3D');
        const modal = document.getElementById('modalZoom');
        const modalImage = document.getElementById('modalImage');
        const modalCounter = document.getElementById('modalCounter');
        const closeModal = document.getElementById('closeModal');
        const modalPrev = document.getElementById('modalPrev');
        const modalNext = document.getElementById('modalNext');

        const images = [
            'assets/img/761775610_1725154875465147_3858048470912172007_n.jpg',
            'assets/img/images.jpg', 
            'assets/img/images (4).jpg', 
            'assets/img/images (3).jpg', 
            'assets/img/images (2).jpg', 
            'assets/img/images (1).jpg',
        ];
        
        if (!track3D) return; 

        const angleStep = 360 / images.length;
        let currentAngle = 0;
        let isDragging = false;
        let startX = 0;
        let startAngle = 0;
        let hoverPause = false;

        images.forEach((url, index) => {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            item.style.backgroundImage = `url('${url}')`;
            item.style.transform = `rotateY(${index * angleStep}deg) translateZ(350px)`;
            item.dataset.index = index;
            
            item.addEventListener('click', () => {
                if(modalImage) modalImage.src = images[index];
                if(modalCounter) modalCounter.textContent = `${index + 1} / ${images.length}`;
                if(modal) modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
            track3D.appendChild(item);
        });

        setInterval(() => {
            if (!isDragging && !hoverPause && modal && !modal.classList.contains('active')) {
                currentAngle += 0.3;
                track3D.style.transform = `rotateY(${currentAngle}deg)`;
            }
        }, 30);

        if (carousel) {
            carousel.addEventListener('mousedown', (e) => {
                isDragging = true;
                startX = e.clientX;
                startAngle = currentAngle;
                carousel.style.cursor = 'grabbing';
                hoverPause = true;
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                const deltaX = e.clientX - startX;
                currentAngle = startAngle + (deltaX / 3) * 0.8;
                track3D.style.transform = `rotateY(${currentAngle}deg)`;
            });

            window.addEventListener('mouseup', () => {
                if (isDragging) {
                    isDragging = false;
                    carousel.style.cursor = 'grab';
                    setTimeout(() => {
                        if (!modal || !modal.classList.contains('active')) hoverPause = false;
                    }, 500);
                }
            });

            carousel.addEventListener('mouseenter', () => { 
                if (!isDragging && (!modal || !modal.classList.contains('active'))) hoverPause = true; 
            });
            carousel.addEventListener('mouseleave', () => { 
                if (!isDragging && (!modal || !modal.classList.contains('active'))) {
                    setTimeout(() => { hoverPause = false; }, 300); 
                }
            });

            let touchStartX = 0, touchStartAngle = 0;
            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
                touchStartAngle = currentAngle;
                hoverPause = true;
            }, { passive: true });

            carousel.addEventListener('touchmove', (e) => {
                const deltaX = e.touches[0].clientX - touchStartX;
                currentAngle = touchStartAngle + (deltaX / 3) * 0.8;
                track3D.style.transform = `rotateY(${currentAngle}deg)`;
            }, { passive: true });

            carousel.addEventListener('touchend', () => {
                setTimeout(() => {
                    if (!modal || !modal.classList.contains('active')) hoverPause = false;
                }, 500);
            }, { passive: true });
        }

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                if(modal) modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }

        let currentModalIndex = 0;
        if (modalPrev) {
            modalPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                currentModalIndex = (currentModalIndex - 1 + images.length) % images.length;
                if(modalImage) modalImage.src = images[currentModalIndex];
                if(modalCounter) modalCounter.textContent = `${currentModalIndex + 1} / ${images.length}`;
            });
        }
        if (modalNext) {
            modalNext.addEventListener('click', (e) => {
                e.stopPropagation();
                currentModalIndex = (currentModalIndex + 1) % images.length;
                if(modalImage) modalImage.src = images[currentModalIndex];
                if(modalCounter) modalCounter.textContent = `${currentModalIndex + 1} / ${images.length}`;
            });
        }
    }

    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.querySelectorAll('.flip-card, .mini-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('is-flipped'));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('is-flipped'); }
        });
        if (hasHover) {
            card.addEventListener('mouseleave', () => card.classList.remove('is-flipped'));
        }
    });

    /*=============== INICIALIZAR CARRUSEL Y AÑO ===============*/
    inicializarCarrusel();

    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

}); 
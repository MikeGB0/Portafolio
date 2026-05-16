// Efecto dinámico de hover en tarjetas de video
document.addEventListener('DOMContentLoaded', () => {
    const videoCards = document.querySelectorAll('.video-card');

    videoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Si cambias a etiquetas <video>, descomenta las líneas de abajo:
            // const video = card.querySelector('video');
            // if(video) video.play();
            
            const overlay = card.querySelector('.play-overlay');
            if(overlay) overlay.style.transform = 'scale(1.2) rotate(15deg)';
        });

        card.addEventListener('mouseleave', () => {
            // Si cambias a etiquetas <video>, descomenta las líneas de abajo:
            // const video = card.querySelector('video');
            // if(video) video.pause();

            const overlay = card.querySelector('.play-overlay');
            if(overlay) overlay.style.transform = 'scale(1) rotate(0deg)';
        });

        // Simulación de apertura o play al hacer clic
        card.addEventListener('click', () => {
            const title = card.querySelector('.placeholder-text').innerText;
            console.log(`Abriendo ventana modal o reproductor para: ${title}`);
            // Aquí podrías implementar una ventana modal (pop-up) para expandir el video
        });
    });
});

// Control de opacidad del header al hacer scroll para no interrumpir la visualización
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(5, 5, 7, 0.95)';
        header.style.padding = '15px 5%';
    } else {
        header.style.background = 'linear-gradient(to bottom, rgba(5,5,7,0.9), transparent)';
        header.style.padding = '25px 5%';
    }
});
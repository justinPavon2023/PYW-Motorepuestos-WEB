// Lógica específica para animaciones 3D en la vista "Servicios"
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.pyw-card-3d');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const angleY = ((e.clientX - rect.left) - (rect.width/2)) / 20;
            const angleX = ((rect.height/2) - (e.clientY - rect.top)) / 20;
            this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function () { 
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)'; 
        });
    });
});
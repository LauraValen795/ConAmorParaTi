const envelope = document.getElementById('envelope');
const controls = document.getElementById('controls');
let currentPage = 1;
const totalPages = 6;

envelope.addEventListener('click', () => {
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        envelope.classList.add('flat');
        setTimeout(() => {
            controls.classList.add('show');
        }, 800);
    }
});

function changePage(step, event) {
    event.stopPropagation();
    const next = currentPage + step;
    if (next >= 1 && next <= totalPages) {
        document.getElementById(`p${currentPage}`).classList.remove('active');
        currentPage = next;
        document.getElementById(`p${currentPage}`).classList.add('active');
    }
    document.getElementById('prevBtn').disabled = (currentPage === 1);
    document.getElementById('nextBtn').disabled = (currentPage === totalPages);
}

function closeCycle(event) {
    event.stopPropagation();
    document.body.style.transition = "opacity 2.5s ease";
    document.body.style.opacity = "0";
    
    setTimeout(() => {
        // Configuración para centrado total del mensaje final
        document.body.style.display = "flex";
        document.body.style.justifyContent = "center";
        document.body.style.alignItems = "center";
        document.body.style.height = "100vh";
        document.body.style.backgroundColor = "black";
        document.body.style.margin = "0";
        
        document.body.innerHTML = `
            <div style="color: white; text-align: center; font-family: 'Segoe UI', sans-serif; padding: 20px; max-width: 800px;">
                <h1 style="font-size: 2rem; line-height: 1.3; margin-bottom: 25px;">
                    Nuestro tiempo juntos: <br>
                    2 años y 1 mes <br>
                    25 meses <br>
                    760 días <br>
                    65´700.115 segundos
                </h1>
                <p style="font-size: 1.1rem; line-height: 1.6; color: #ececec;">
                    Gracias por haber sido mi destino estos dos años y por permitirme ser el tuyo, por el mundo que construimos juntos, 
                    no con tristeza, sino con el honor de haberlo vivido a tu lado. De aquí en adelante tienes que seguir tu camino, 
                    cumplir todos tus sueños. Y Si algún día dudas de ti o sientes que no puedes recuerda que hubo y hay alguien que desde la distancia te ama, 
                    cree y confía en que lo lograras así que…      
                    Adelante campeón, tú puedes 💜
                </p>
            </div>
        `;
        document.body.style.opacity = "1";
    }, 2500);
}
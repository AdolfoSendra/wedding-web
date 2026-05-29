// ===== PANTALLA DE INICIO - VERSIÓN EXTREMA =====
document.addEventListener('DOMContentLoaded', function() {
    const introScreen = document.getElementById('introScreen');
    const introVideo = document.getElementById('introVideo');
    const mainContent = document.getElementById('mainContent');
    const musicaFondo = document.getElementById('musicaFondo');
    
    // FORZAR que los nombres se vean desde el principio (para probar)
    const misael = document.querySelector('.nombre-misael');
    const ampersand = document.querySelector('.ampersand-symbol');
    const lara = document.querySelector('.nombre-lara');
    const fecha = document.querySelector('.fecha-boda');
    const flecha = document.querySelector('.scroll-indicator');
    
    // Poner los nombres visibles inmediatamente (solo para probar)
    if (misael) misael.style.opacity = '1';
    if (ampersand) ampersand.style.opacity = '1';
    if (lara) lara.style.opacity = '1';
    if (fecha) fecha.style.opacity = '1';
    if (flecha) flecha.style.opacity = '1';
    
    function mostrarPaginaPrincipal() {
        // Iniciar música
        if (musicaFondo) {
            musicaFondo.play();
            musicaFondo.loop = true;
        }
        
        // Ocultar intro
        introScreen.style.display = 'none';
        
        // Mostrar main
        mainContent.style.display = 'block';
        
        // Restaurar scroll
        document.body.style.overflow = 'auto';
        
        window.scrollTo(0, 0);
    }
    
    // Al hacer clic, reproducir video
    introScreen.addEventListener('click', function() {
        introVideo.play();
        introVideo.onended = mostrarPaginaPrincipal;
    });
});
// ===== EL RESTO DE TU CÓDIGO EXISTENTE VA AQUÍ ABAJO =====
// Selecciona todos los elementos con fade-item
const fadeElements = document.querySelectorAll('.fade-item, .fade-section, .fade-in');

// Crea el observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach(element => {
    observer.observe(element);
});

// Configura la fecha de destino
const targetDate = new Date(2026, 11, 22, 18, 0, 0).getTime(); 

const updateCountdown = () => {
    const now = new Date().getTime();
    const gap = targetDate - now;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap / day);
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute);
    const s = Math.floor((gap % minute) / second);

    document.getElementById("days").innerText = d < 10 ? '0' + d : d;
    document.getElementById("hours").innerText = h < 10 ? '0' + h : h;
    document.getElementById("minutes").innerText = m < 10 ? '0' + m : m;
    document.getElementById("seconds").innerText = s < 10 ? '0' + s : s;

    if (gap < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "¡Es hoy!";
    }
};

const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// Modal de regalos
function abrirModal() {
    document.getElementById("modalRegalo").style.display = "flex";
}

function cerrarModal() {
    document.getElementById("modalRegalo").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("modalRegalo");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// FORMULARIO RSVP
let confirmaciones = [];

function cargarConfirmaciones() {
    const guardadas = localStorage.getItem('rsvp_confirmaciones');
    if (guardadas) {
        confirmaciones = JSON.parse(guardadas);
        mostrarListaConfirmados();
    }
}

function guardarConfirmaciones() {
    localStorage.setItem('rsvp_confirmaciones', JSON.stringify(confirmaciones));
    mostrarListaConfirmados();
}

function mostrarListaConfirmados() {
    const listaDiv = document.getElementById('listaConfirmados');
    if (!listaDiv) return;
    
    if (confirmaciones.length === 0) {
        listaDiv.innerHTML = '<p style="text-align:center; color:#999;">No hay confirmaciones aún</p>';
        return;
    }
    
    listaDiv.innerHTML = confirmaciones.map((conf, index) => {
        let estadoClass = '';
        let estadoText = '';
        if (conf.asistencia === 'si') {
            estadoClass = 'estado-si';
            estadoText = '✅ Asistirá';
        } else if (conf.asistencia === 'no') {
            estadoClass = 'estado-no';
            estadoText = '❌ No asiste';
        } else {
            estadoClass = 'estado-talvez';
            estadoText = '🤔 Tal vez';
        }
        
        return `
            <div class="card-confirmado">
                <div class="info-confirmado">
                    <h4>${escapeHtml(conf.nombre)}</h4>
                    <p>📧 ${escapeHtml(conf.email)}</p>
                    ${conf.telefono ? `<p>📱 ${escapeHtml(conf.telefono)}</p>` : ''}
                    ${conf.invitados ? `<p>👥 Invitados: ${conf.invitados}</p>` : ''}
                    ${conf.mensaje ? `<p>💬 "${escapeHtml(conf.mensaje)}"</p>` : ''}
                    ${conf.cancion ? `<p>🎵 Canción: ${escapeHtml(conf.cancion)}</p>` : ''}
                    <p><small>📅 ${new Date(conf.fecha).toLocaleString()}</small></p>
                </div>
                <div class="estado-confirmado ${estadoClass}">${estadoText}</div>
            </div>
        `;
    }).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function configurarFormulario() {
    const asistenciaSelect = document.getElementById('asistencia');
    const campoInvitados = document.getElementById('campo-invitados');
    
    if (asistenciaSelect) {
        asistenciaSelect.addEventListener('change', function() {
            if (campoInvitados) {
                campoInvitados.style.display = this.value === 'si' ? 'block' : 'none';
            }
        });
    }
    
    const musicaCheck = document.getElementById('musica');
    const cancionInput = document.getElementById('cancion');
    
    if (musicaCheck) {
        musicaCheck.addEventListener('change', function() {
            cancionInput.style.display = this.checked ? 'block' : 'none';
        });
    }
}

const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzow3A0cJkfqmh6usVTJSQvOnnAVbPnIgdV4qOGuQAnTjpEcJhSM3DBGfOjmhpykpEXgA/exec';

function inicializarFormulario() {
    const form = document.getElementById('formRSVP');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const btnSubmit = form.querySelector('.btn-rsvp');
        const textoOriginal = btnSubmit.textContent;
        btnSubmit.textContent = '⏳ Enviando...';
        btnSubmit.disabled = true;
        
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const asistencia = document.getElementById('asistencia').value;
        const invitados = document.getElementById('invitados') ? document.getElementById('invitados').value : '1';
        const mensaje = document.getElementById('mensaje').value.trim();
        const musica = document.getElementById('musica').checked;
        const cancion = document.getElementById('cancion') ? document.getElementById('cancion').value.trim() : '';
        
        if (!nombre || !email || !asistencia) {
            mostrarMensaje('Por favor, completa los campos obligatorios (*)', 'error');
            btnSubmit.textContent = textoOriginal;
            btnSubmit.disabled = false;
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            mostrarMensaje('Por favor, ingresa un email válido', 'error');
            btnSubmit.textContent = textoOriginal;
            btnSubmit.disabled = false;
            return;
        }
        
        const nuevaConfirmacion = {
            nombre: nombre,
            email: email,
            telefono: telefono,
            asistencia: asistencia,
            invitados: asistencia === 'si' ? invitados : '0',
            mensaje: mensaje,
            cancion: musica ? cancion : '',
            fecha: new Date().toISOString()
        };
        
        try {
            await fetch(GOOGLE_SHEETS_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(nuevaConfirmacion)
            });
            
            const guardadas = localStorage.getItem('rsvp_confirmaciones');
            const confirmaciones = guardadas ? JSON.parse(guardadas) : [];
            confirmaciones.push({...nuevaConfirmacion, id: Date.now()});
            localStorage.setItem('rsvp_confirmaciones', JSON.stringify(confirmaciones));
            
            mostrarMensaje(`✨ ¡Gracias ${nombre} por confirmar! Tu respuesta ha sido guardada. ✨`, 'exito');
            
            form.reset();
            if (document.getElementById('campo-invitados')) {
                document.getElementById('campo-invitados').style.display = 'none';
            }
            if (document.getElementById('cancion')) {
                document.getElementById('cancion').style.display = 'none';
            }
            
        } catch (error) {
            console.error('Error:', error);
            mostrarMensaje('Hubo un error al guardar. Por favor, intentá de nuevo.', 'error');
        } finally {
            btnSubmit.textContent = textoOriginal;
            btnSubmit.disabled = false;
        }
    });
}

function mostrarMensaje(texto, tipo) {
    const mensajeDiv = document.getElementById('mensajeRSVP');
    if (mensajeDiv) {
        mensajeDiv.textContent = texto;
        mensajeDiv.className = `mensaje-rsvp ${tipo}`;
        mensajeDiv.style.display = 'block';
        
        setTimeout(() => {
            mensajeDiv.style.display = 'none';
        }, 5000);
    }
}

function exportarConfirmaciones() {
    if (confirmaciones.length === 0) {
        alert('No hay confirmaciones para exportar');
        return;
    }
    
    let csvContent = "Nombre,Email,Teléfono,Asistencia,Invitados,Mensaje,Canión,Fecha\n";
    
    confirmaciones.forEach(conf => {
        const row = [
            `"${conf.nombre}"`,
            `"${conf.email}"`,
            `"${conf.telefono || ''}"`,
            conf.asistencia,
            conf.invitados,
            `"${conf.mensaje || ''}"`,
            `"${conf.cancion || ''}"`,
            conf.fecha
        ].join(',');
        csvContent += row + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'confirmaciones_boda.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function limpiarConfirmaciones() {
    if (confirm('¿Estás segura/o? Esto eliminará TODAS las confirmaciones guardadas.')) {
        confirmaciones = [];
        guardarConfirmaciones();
        mostrarMensaje('Todas las confirmaciones han sido eliminadas', 'exito');
    }
}

function mostrarAdmin() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('admin') === 'true') {
        const adminSection = document.getElementById('confirmadosSection');
        if (adminSection) {
            adminSection.style.display = 'block';
        }
    }
}

// Inicializar todo
document.addEventListener('DOMContentLoaded', function() {
    cargarConfirmaciones();
    configurarFormulario();
    inicializarFormulario();
    mostrarAdmin();
});

// Hacer funciones globales
window.exportarConfirmaciones = exportarConfirmaciones;
window.limpiarConfirmaciones = limpiarConfirmaciones;
window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;
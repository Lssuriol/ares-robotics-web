let leads = JSON.parse(localStorage.getItem('ares_leads')) || [];
const leadCountSpan = document.getElementById('leadCount');
leadCountSpan.textContent = leads.length;

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nuevoLead = {
        fecha: new Date().toLocaleString('es-PE'),
        nombre: document.getElementById('nombre').value.trim(),
        entidad: document.getElementById('entidad').value.trim(),
        sector: document.getElementById('sector').value,
        telefono: document.getElementById('telefono').value.trim(),
        mensaje: document.getElementById('mensaje').value.trim() || 'Sin comentarios adicionales'
    };

    // 1. Guardar en el registro local para exportar a Excel
    leads.push(nuevoLead);
    localStorage.setItem('ares_leads', JSON.stringify(leads));
    leadCountSpan.textContent = leads.length;

    // 2. Mostrar confirmación en la página
    const feedback = document.getElementById('formFeedback');
    feedback.textContent = '✓ Solicitud guardada en registro Excel y redirigiendo a WhatsApp...';

    // 3. Preparar mensaje de WhatsApp
    const numeroWhatsApp = "51930664136";
    let texto = `Hola *ARES Robotics S.A.C.*, registro solicitud de Prueba de Concepto:%0A%0A`;
    texto += `• *Contacto:* ${encodeURIComponent(nuevoLead.nombre)}%0A`;
    texto += `• *Entidad:* ${encodeURIComponent(nuevoLead.entidad)}%0A`;
    texto += `• *Sector:* ${encodeURIComponent(nuevoLead.sector)}%0A`;
    texto += `• *Teléfono:* ${encodeURIComponent(nuevoLead.telefono)}%0A`;
    texto += `• *Detalle:* ${encodeURIComponent(nuevoLead.mensaje)}`;

    setTimeout(() => {
        window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank');
        document.getElementById('contactForm').reset();
    }, 700);
});

// Descargar base de datos en formato Excel (.csv)
document.getElementById('exportExcelBtn').addEventListener('click', function() {
    if (leads.length === 0) {
        alert('Aún no hay registros en el formulario. Llena una prueba primero para descargar el Excel.');
        return;
    }

    let csv = '\uFEFFFecha y Hora;Nombre y Cargo;Empresa / Entidad;Sector;Telefono;Consulta\n';
    leads.forEach(item => {
        csv += `"${item.fecha}";"${item.nombre}";"${item.entidad}";"${item.sector}";"${item.telefono}";"${item.mensaje.replace(/"/g, '""')}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Leads_ARES_Robotics_${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
});

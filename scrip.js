function generarId() {
    return "ID" + Math.floor(Math.random() * 10000);
}

function calcular() {
    const equipos = parseInt(document.getElementById("equipos").value);
    const dias = parseInt(document.getElementById("dias").value);
    const diasExtra = parseInt(document.getElementById("diasExtra").value);
    const tipo = document.getElementById("tipo").value;

    const valorDia = 35000;

    if (equipos < 2) {
        alert("Debe alquilar mínimo 2 equipos.");
        return;
    }

    let subtotal = equipos * dias * valorDia;
    let ajuste = 0;
    let mensajeAjuste = "";

    // Recargo o descuento según tipo
    if (tipo === "fuera") {
        ajuste += subtotal * 0.05;
        mensajeAjuste += "Recargo 5% por servicio fuera de la ciudad.<br>";
    }

    if (tipo === "establecimiento") {
        ajuste -= subtotal * 0.05;
        mensajeAjuste += "Descuento 5% por uso dentro del establecimiento.<br>";
    }

    // Descuento por días adicionales (máximo 10%)
    if (diasExtra > 0 && dias >= 3) {
        let descuentoExtra = Math.min(diasExtra * 0.02, 0.10);
        ajuste -= subtotal * descuentoExtra;
        mensajeAjuste += `Descuento ${(descuentoExtra * 100)}% por días adicionales.<br>`;
    }

    let total = subtotal + ajuste;

    document.getElementById("resultado").innerHTML = `
        <h3>Resumen de Factura</h3>
        <strong>ID Cliente:</strong> ${generarId()} <br>
        <strong>Equipos:</strong> ${equipos} <br>
        <strong>Días iniciales:</strong> ${dias} <br>
        <strong>Días adicionales:</strong> ${diasExtra} <br>
        ${mensajeAjuste}
        <hr>
        <strong>Total a pagar:</strong> $${total.toLocaleString()}
    `;
}
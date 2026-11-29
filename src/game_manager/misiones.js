// Archivo nuevo: src/game_manager/misiones.js

export let tareas = {
    plantar: { actual: 0, meta: 5, nombre: "Plantar 5 cultivos" },
    vender: { actual: 0, meta: 1, nombre: "Vender 1 cultivo en la tienda" }
};

export function completarTarea(tipo) {
    if (tareas[tipo] && tareas[tipo].actual < tareas[tipo].meta) {
        tareas[tipo].actual++;
        actualizarPantallaMisiones();
        
        if (tareas[tipo].actual === tareas[tipo].meta) {
            // Aquí luego le daremos recompensas (XP o dinero)
            alert("¡Tarea completada: " + tareas[tipo].nombre + "!");
        }
    }
}

export function actualizarPantallaMisiones() {
    let contenedor = document.getElementById("panel-misiones");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "panel-misiones";
        // Estilos básicos para que se vea bonito en la esquina
        contenedor.style.position = "absolute";
        contenedor.style.top = "10px";
        contenedor.style.right = "10px";
        contenedor.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
        contenedor.style.color = "white";
        contenedor.style.padding = "10px";
        contenedor.style.borderRadius = "8px";
        contenedor.style.zIndex = "1000";
        contenedor.style.fontFamily = "sans-serif";
        document.body.appendChild(contenedor);
    }
    
    let html = "<h3>Misiones</h3><ul style='list-style: none; padding: 0; margin: 0;'>";
    for (let key in tareas) {
        let t = tareas[key];
        let check = t.actual >= t.meta ? "✅" : "⬜";
        html += `<li style="margin-bottom: 5px;">${check} ${t.nombre} (${t.actual}/${t.meta})</li>`;
    }
    html += "</ul>";
    contenedor.innerHTML = html;
}

// Arrancar el panel al cargar
document.addEventListener("DOMContentLoaded", actualizarPantallaMisiones);

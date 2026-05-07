export default class Cl_vConcursoBootStrap {
    btNuevoAspirante;
    lblPuntajeMayor;
    lblAspiranteMayor;
    lblSubTotal;
    lblPromedioSubtotales;
    lblPromedioEdades;
    lblListado;
    vista;
    constructor() {
        this.vista = document.getElementById("concurso");
        this.btNuevoAspirante = document.getElementById("concurso_btNuevoAspirante");
        this.lblPuntajeMayor = document.getElementById("concurso_lblPuntajeMayor");
        this.lblAspiranteMayor = document.getElementById("concurso_lblAspiranteMayor");
        this.lblSubTotal = document.getElementById("concurso_lblSubTotal");
        this.lblPromedioSubtotales = document.getElementById("concurso_lblPromedioSubtotales");
        this.lblPromedioEdades = document.getElementById("concurso_lblPromedioEdades");
        this.lblListado = document.getElementById("concurso_lblListado");
    }
    onNuevoAspirante(callback) {
        this.btNuevoAspirante.onclick = callback;
    }
    escribirEnLista(nombre, apellido, cedula, edadAnios, pIA, pPrep, pDiplomas, pEdad, pTotal) {
        if (this.lblListado) {
            // Usamos += para que cada nuevo aspirante se pegue al final de la lista
            this.lblListado.innerHTML += `
            <div class="border-bottom py-2 d-flex justify-content-between align-items-center">
                <div>
                    <strong>${nombre} ${apellido}</strong>
                    <div class="text-muted" style="font-size: 0.85em">
                        Cédula: ${cedula} | Edad: ${edadAnios} años | Puntos Indice: ${pIA} | Puntos Preparación: ${pPrep} | Puntos Diplomas: ${pDiplomas} | Puntos Edad: ${pEdad}
                    </div>
                </div>
                <div class="text-end">
                    <span class="badge bg-success">Total: ${pTotal.toFixed(2)} pts</span>
                </div>
            </div>
        `;
        }
    }
    reportar({ ganador, nombreMayor, subTotal, promedioSubtotales, promedioEdades }) {
        this.lblPuntajeMayor.innerHTML = `${ganador}`;
        this.lblAspiranteMayor.innerHTML = `${nombreMayor}`;
        this.lblSubTotal.innerHTML = `${subTotal}`;
        this.lblPromedioSubtotales.innerHTML = `${promedioSubtotales.toFixed(2)}`;
        this.lblPromedioEdades.innerHTML = `${promedioEdades.toFixed(2)}`;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.style.display = "block";
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.style.display = "none";
    }
}
//# sourceMappingURL=Cl_vConcursoBootStrap.js.map
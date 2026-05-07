export default class Cl_vConcurso {
    lblPuntajeMayor;
    lblAspiranteMayor;
    lblSubTotal;
    lblPromedioSubtotales;
    lblPromedioEdades;
    lblListado;
    btNuevoAspirante;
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
    escribirEnLista(nombre, apellido, cedula, edadAnios, pIA, pPrep, pDiplomas, pEdad, pTotal) {
        if (this.lblListado) {
            // Se usa += para ir acumulando los registros en el HTML
            this.lblListado.innerHTML += `
                <div class="border-bottom py-2">
                    <strong>${nombre} ${apellido}</strong> | 
                    cedula: ${cedula}|
                    Edad: ${edadAnios}| Puntos Indice: ${pIA} | Puntos Preparación: ${pPrep} | Puntos Diplomas: ${pDiplomas} | Puntos Edad:(${pEdad} pts) | 
                    Total: ${pTotal}
                </div>
            `;
        }
    }
    onNuevoAspirante(callback) {
        this.btNuevoAspirante.onclick = callback;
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
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vConcurso.js.map
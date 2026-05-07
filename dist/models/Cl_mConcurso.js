export default class Cl_mConcurso {
    auxAspirante = "";
    mayor = 0;
    acumuladoPuntajes = 0;
    contAspirantes = 0;
    acumuladoEdades = 0;
    procesarAspirante(e) {
        this.contAspirantes++;
        this.acumuladoPuntajes += e.puntosSubtotal;
        this.acumuladoEdades += e.edad;
        if (e.puntosSubtotal > this.mayor) {
            this.mayor = e.puntosSubtotal;
            this.auxAspirante = `${e.nombre} ${e.apellido}`;
        }
    }
    get nombreMayorAumento() {
        return this.auxAspirante;
    }
    get ganador() {
        return this.mayor;
    }
    get puntosTotalSubtotal() {
        return this.acumuladoPuntajes;
    }
    get promedioSubtotales() {
        if (this.contAspirantes === 0)
            return 0;
        return this.acumuladoPuntajes / this.contAspirantes;
    }
    get promedioEdades() {
        if (this.contAspirantes === 0)
            return 0;
        return this.acumuladoEdades / this.contAspirantes;
    }
}
//# sourceMappingURL=Cl_mConcurso.js.map
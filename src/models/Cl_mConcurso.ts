import Cl_mAspirante from "./Cl_mAspirante.js";

export default class Cl_mConcurso {
  private auxAspirante: string = "";
  private mayor: number = 0;
  private acumuladoPuntajes : number = 0;
  private contAspirantes: number = 0;
  private acumuladoEdades: number = 0;
  procesarAspirante(e: Cl_mAspirante): void {
    this.contAspirantes++;
     this.acumuladoPuntajes += e.puntosSubtotal;
    this.acumuladoEdades += e.edad;
    if ( e.puntosSubtotal > this.mayor) {
      this.mayor = e.puntosSubtotal;
      this.auxAspirante = `${e.nombre} ${e.apellido}`;
    
    }
  }
  get nombreMayorAumento(): string {
    return this.auxAspirante;
  }
   get ganador(): number {
        return this.mayor;
    }
  get puntosTotalSubtotal(): number {
    return this.acumuladoPuntajes;
  }
  get promedioSubtotales(): number {
        if (this.contAspirantes === 0) return 0;
        return this.acumuladoPuntajes / this.contAspirantes;
    }
  get promedioEdades(): number {
        if (this.contAspirantes === 0) return 0;
        return this.acumuladoEdades / this.contAspirantes;
    }
}

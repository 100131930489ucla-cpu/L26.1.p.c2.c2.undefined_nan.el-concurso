import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mAspirante extends Cl_mPersona{
private _puntosIA: number = 0;
private _puntosPrep: number = 0; 
private _puntosDiplomas: number = 0; 

 constructor({nombre, apellido, cedula, sexo, fechaNac, puntosIA, puntosPrep, puntosDiplomas}: {nombre: string; apellido: string; cedula: number; sexo: string; fechaNac: Date | null; puntosIA: number; puntosPrep: number; puntosDiplomas: number;}) {
        super({ nombre, apellido, cedula, sexo, fechaNac });
        this._puntosIA = puntosIA;
        this._puntosPrep = puntosPrep;
        this._puntosDiplomas = puntosDiplomas;
    }

    get puntosIA(): number {
        return this._puntosIA;
    }

    set puntosIA(value: number) {
        if (value < 0) this._puntosIA = 0;
        else if (value > 25) this._puntosIA = 25;
        else this._puntosIA = value;
    }

    get puntosPrep(): number {
        return this._puntosPrep;
    }

    set puntosPrep(value: number) {
        if (value < 0) this._puntosPrep = 0;
        else if (value > 15) this._puntosPrep = 15;
        else this._puntosPrep = value;
    }

    get puntosDiplomas(): number {
        return this._puntosDiplomas;
    }

    set puntosDiplomas(value: number) {
        if (value < 0) this._puntosDiplomas = 0;
        else if (value > 10) this._puntosDiplomas = 10;
        else this._puntosDiplomas = value;
    }

    // Calcular puntos por edad basado en fecha de nacimiento
    get edad(): number {
    if (!super.fechaNac) return 0; // O super.fechaNac según tu clase Persona
    const hoy = new Date();
    let edadAnios = hoy.getFullYear() - super.fechaNac.getFullYear();
    const mesDiff = hoy.getMonth() - super.fechaNac.getMonth();
    if (mesDiff < 0 || (mesDiff === 0 && hoy.getDate() < super.fechaNac.getDate())) {
        edadAnios--;
    }
    return edadAnios;
}

// 2. Este devuelve los PUNTOS según la edad para el concurso
get puntosEdad(): number {
    const e = this.edad; // Usamos el getter de arriba
    if (e < 30) return 10;
    if (e < 40) return 5;
    return 0;
}

    // Calcular puntaje total
    get puntosSubtotal(): number {
        return this.puntosIA + 
               this.puntosPrep + 
               this.puntosDiplomas + 
               this.puntosEdad;
    }
}
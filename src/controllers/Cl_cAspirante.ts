import Cl_mAspirante from "../models/Cl_mAspirante.js";
import type { I_vAspirante } from "../interface/I_vAspirante.js";

export default class Cl_cAspirante {
    private vista: I_vAspirante;

    constructor(vista: I_vAspirante) {
        this.vista = vista;
    }

    solicitarAspirante(callback: (aspirante: Cl_mAspirante | null) => void): void {
        this.vista.mostrar();
        this.vista.onAceptar(() => {
            const aspirante = new Cl_mAspirante({
                nombre: this.vista.nombre,
                apellido: this.vista.apellido,
                cedula: this.vista.cedula,
                sexo: this.vista.sexo,
                fechaNac: this.vista.fechaNac,
                puntosIA: this.vista.puntosIA,
                puntosPrep: this.vista.puntosPrep,
                puntosDiplomas: this.vista.puntosDiplomas
            });
            this.vista.ocultar();
            callback(aspirante);
        });
        this.vista.onCancelar(() => {
            this.vista.ocultar();
            callback(null);
        });
    }
}
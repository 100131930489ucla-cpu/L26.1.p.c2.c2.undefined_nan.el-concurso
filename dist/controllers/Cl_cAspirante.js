import Cl_mAspirante from "../models/Cl_mAspirante.js";
export default class Cl_cAspirante {
    vista;
    constructor(vista) {
        this.vista = vista;
    }
    solicitarAspirante(callback) {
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
//# sourceMappingURL=Cl_cAspirante.js.map
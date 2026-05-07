import Cl_mConcurso from "../models/Cl_mConcurso.js";
import type { I_vConcurso } from "../interface/I_vConcurso.js";
import Cl_cAspirante from "./Cl_cAspirante.js";
import Cl_mAspirante from "../models/Cl_mAspirante.js";

export default class Cl_cConcurso {
  private mConcurso: Cl_mConcurso = new Cl_mConcurso();
  private vConcurso: I_vConcurso;
  private cAspirante: Cl_cAspirante;

  constructor(vistaConcurso: I_vConcurso, controladorAspirante: Cl_cAspirante) {
        this.vConcurso = vistaConcurso;
        this.cAspirante = controladorAspirante;
        this.recargarDatosPrueba();
     

        // 1. CARGA DE DATOS DE PRUEBA
        this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Ana", apellido: "Gil", cedula: 8888, sexo: "F", 
    fechaNac: new Date(2001, 5, 15), // Mes 5 es Junio en JS
    puntosIA: 11, puntosPrep: 5, puntosDiplomas: 0 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Mery", apellido: "Paz", cedula: 6666, sexo: "F", 
    fechaNac: new Date(1999, 6, 25), // Julio
    puntosIA: 4, puntosPrep: 0, puntosDiplomas: 7 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Juan", apellido: "Sanz", cedula: 9999, sexo: "M", 
    fechaNac: new Date(1980, 8, 20), // Septiembre
    puntosIA: 7, puntosPrep: 12, puntosDiplomas: 0 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Paty", apellido: "Ortiz", cedula: 3333, sexo: "F", 
    fechaNac: new Date(1970, 4, 14), // Mayo
    puntosIA: 18, puntosPrep: 0, puntosDiplomas: 5 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Liz", apellido: "Ramos", cedula: 2222, sexo: "F", 
    fechaNac: new Date(2005, 0, 3), // Enero
    puntosIA: 17, puntosPrep: 8, puntosDiplomas: 5 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Raul", apellido: "Mendez", cedula: 5555, sexo: "M", 
    fechaNac: new Date(1995, 9, 11), // Octubre
    puntosIA: 7, puntosPrep: 15, puntosDiplomas: 1 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Tony", apellido: "Flores", cedula: 7777, sexo: "M", 
    fechaNac: new Date(1999, 7, 7), // Agosto
    puntosIA: 5, puntosPrep: 6, puntosDiplomas: 7 
}));

this.mConcurso.procesarAspirante(new Cl_mAspirante({ 
    nombre: "Gaby", apellido: "Lopez", cedula: 1111, sexo: "F", 
    fechaNac: new Date(1966, 6, 19), // Julio
    puntosIA: 17, puntosPrep: 3, puntosDiplomas: 6 
}));
        // 2. CONFIGURACIÓN DE EVENTOS
        this.vConcurso.onNuevoAspirante(() => this.procesar1Aspirante());

        // 3. ACTUALIZACIÓN INICIAL
        this.actualizarPantalla();
    }

    private recargarDatosPrueba(): void {
    const datos = [
        { n: "Ana", a: "Gil", c: 8888, s: "F", f: new Date(2001, 5, 15), ia: 11, p: 5, d: 0 },
        { n: "Mery", a: "Paz", c: 6666, s: "F", f: new Date(1999, 6, 25), ia: 4, p: 0, d: 7 },
        { n: "Juan", a: "Sanz", c: 9999, s: "M", f: new Date(1980, 8, 20), ia: 7, p: 12, d: 0 },
        { n: "Paty", a: "Ortiz", c: 3333, s: "F", f: new Date(1970, 4, 14), ia: 18, p: 0, d: 5 },
        { n: "Liz", a: "Ramos", c: 2222, s: "F", f: new Date(2005, 0, 3), ia: 17, p: 8, d: 5 },
        { n: "Raul", a: "Méndez", c: 5555, s: "M", f: new Date(1995, 9, 11), ia: 7, p: 15, d: 1 },
        { n: "Tony", a: "Flores", c: 7777, s: "M", f: new Date(1999, 7, 7), ia: 5, p: 6, d: 7 },
        { n: "Gaby", a: "López", c: 1111, s: "F", f: new Date(1966, 6, 19), ia: 17, p: 3, d: 6 }
    ];

    datos.forEach(d => {
        const asp = new Cl_mAspirante({
            nombre: d.n,
            apellido: d.a,
            cedula: d.c, // Agregado para cumplir con el constructor
            sexo: d.s,   // Agregado para cumplir con el constructor
            fechaNac: d.f,
            puntosIA: d.ia,
            puntosPrep: d.p,
            puntosDiplomas: d.d
        });

        this.mConcurso.procesarAspirante(asp);
        this.vConcurso.escribirEnLista(
            asp.nombre, 
            asp.apellido, 
            asp.cedula, // Agregado para mostrar la cédula en la lista
            asp.edad, 
            asp.puntosIA,
            asp.puntosPrep,
            asp.puntosDiplomas,
            asp.puntosEdad, 
            asp.puntosSubtotal
        );
    });

    this.actualizarPantalla();
}

    private actualizarPantalla(): void {
        this.vConcurso.reportar({
            ganador: this.mConcurso.ganador,
            nombreMayor: this.mConcurso.nombreMayorAumento,
            subTotal: this.mConcurso.puntosTotalSubtotal,
            promedioSubtotales: this.mConcurso.promedioSubtotales,
            promedioEdades: this.mConcurso.promedioEdades
        });
    }



    procesar1Aspirante(): void {
    this.cAspirante.solicitarAspirante((aspirante) => {
        if (aspirante != null) {
            // 1. El modelo procesa (suma al contador y a los acumuladores)
            this.mConcurso.procesarAspirante(aspirante);

            // 2. Reportamos el registro individual a la lista dinámica
            this.vConcurso.escribirEnLista(
                aspirante.nombre,
                aspirante.apellido,
                aspirante.cedula, // Agregado para mostrar la cédula en la lista
                aspirante.edad, 
                aspirante.puntosIA,
                aspirante.puntosPrep,
                aspirante.puntosDiplomas,
                aspirante.puntosEdad, // Los puntos calculados
                aspirante.puntosSubtotal // El total con el tope de 30
            );

            // 3. Actualizamos el cuadro general (Promedios y Ganador)
            this.actualizarPantalla();
        }
    });
}   
     
    }
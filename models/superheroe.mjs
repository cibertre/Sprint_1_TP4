export class Superheroe {
   constructor (id, nombreSuperheroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo) {
        this.id = id;
        this.nombreSuperheroe = nombreSuperheroe;
        this.nombreReal = nombreReal;
        this.nombreSociedad = nombreSociedad;
        this.edad = edad;
        this.planetaOrigen = planetaOrigen;
        this.debilidad = debilidad;
        this.poder = poder;
        this.habilidadEspecial = habilidadEspecial;
        this.aliado = aliado;
        this.enemigo = enemigo;
    };
}   

//Metodo para marcar un Superheroe como favorito
Superheroe.prototype.marcarComoFavorito = function() {
    this.favorito = true;
};      

// Metodo para validar que el Superheroe tenga un poder definido
Superheroe.prototype.tienePoderDefinido = function() {
    return this.poder !== undefined && this.poder !== null && this.poder !== '';
};      
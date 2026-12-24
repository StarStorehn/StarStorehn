/* ============================================================
   ★ ESTE ES EL ARCHIVO QUE USTED EDITA ★
   Cambie solo lo que está entre comillas o los números.
   Guarde y vuelva a subir el archivo a su hosting.
   ============================================================ */
const TIENDA = {
  whatsapp: "9791-7053",   // ← SU NÚMERO: 504 + 8 dígitos, sin espacios ni +
  lema: "Cada paso, como estrella",
  subtitulo: "Zapatos para toda la familia. Envíos a nivel nacional a todo Honduras.",
  palabraFondo: "STAR STORE",

  colores: {
    fondo: "#e4e4e4",        // gris claro
    tarjeta: "#f7f7f7",
    negro: "#111111",
    oferta: "#d90429"        // descuentos
  },

  // FOTOS GRANDES DE LA PORTADA: guárdelas en img/ (mejor PNG sin fondo)
  portada: ["img/portada1.png", "img/portada2.png", "img/portada3.png"]
};

/* PRODUCTOS
   Para AGREGAR uno: copie un bloque { ... }, péguelo y cambie los datos.
   No olvide la coma entre bloques. Cada "id" debe ser distinto.
   antes: 0 = sin oferta.  agotadas: tallas que salen tachadas.
   genero: "Hombre", "Mujer" o "Unisex".  edad: "Adulto" o "Niño".        */
const PRODUCTOS = [
  { id:1, nombre:"NIKE AF1", genero:"Unisex", edad:"Adulto", tipo:"clasico",
    precio:950, antes:1299, tallas:[35-40], agotadas:[40-45], foto:"img/zapato1.png",
    descripcion:"Estilo clásico sobre suela moderna." },

  { id:2, nombre:"Tenis urbano blanco", genero:"Hombre", edad:"Adulto", tipo:"Tenis",
    precio:850, antes:1100, tallas:[7,8,9,10,11], agotadas:[], foto:"img/zapato2.png",
    descripcion:"Nike Air Force 1 is a classic basketball‑turned‑lifestyle sneaker known for its clean design, durable build, and signature Nike Air cushioning. It debuted in 1982, designed by Bruce Kilgore, and remains one of Nike’s most iconic and best‑selling shoes." },

  { id:3, nombre:"Tenis escolar", genero:"Unisex", edad:"Niño", tipo:"Tenis",
    precio:550, antes:0, tallas:[1,2,3,4], agotadas:[], foto:"img/zapato3.png",
    descripcion:"Resistente, para correr y jugar." }
];

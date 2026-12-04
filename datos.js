/* =============================================================================
   PARÁMETROS DEL CLUB — Ateneo Don Bosco Handball

   Este es el ÚNICO archivo que hay que tocar para cambiar contenido.
   Lo usan las dos páginas: index.html (la web) y plan-sponsoreo.html
   (el plan 2027). Si cambiás el WhatsApp acá, cambia en las dos.

   Lo marcado con ⚠️ está pendiente de confirmar.
   ============================================================================= */

const DATOS = {

  /* --------- PORTADA DE LANZAMIENTO (index.html) --------- */

  // Día y hora en que abre la web completa.
  lanzamiento: "2026-09-20T10:00:00",

  // Promoción de apertura. Dejalo en "" para que no se muestre.
  oferta: "",

  // Aviso del club: una barra arriba de todo, con un botón que abre el detalle. Se puede cerrar
  // (vuelve a aparecer en la próxima visita, no se guarda nada). Con aviso:null no se muestra.
  // "hasta" es el último día que se muestra; después de esa fecha desaparece solo.
  // Temática de temporada: pinta la web entre esas dos fechas (guirnalda arriba y nieve en la
  // portada, con los colores del escudo). Con tema:null no se muestra nada.
  // Para verla antes de tiempo, agregar ?tema=navidad a la dirección.
  tema: { nombre: "navidad", desde: "2026-11-27", hasta: "2026-12-26" },

  // Festejo del club: tira chispas sobre el tablero de la portada, una vez por visita (no se
  // guarda nada: vuelve a salir si recargás). Desaparece solo pasada la fecha "hasta".
  // Con festejo:null no se muestra.
  festejo: { hasta: "2026-12-21", motivo: "Ascenso a Liga Plata" },

  aviso: {
    hasta: "2026-11-30",
    etiqueta: "Rifa 2026",
    texto: "Ya está en marcha la rifa del club. Pedile el talonario a tu entrenador.",
    boton: "De qué se trata",
    titulo: "Una rifa por nuestro club",
    bajada: "Ser parte de un club es mucho más que venir a entrenar y jugar un partido. Es compartir momentos, aprender, hacer amigos, ponerse la camiseta y sentir que somos parte de algo más grande. Para que eso sea posible hay un montón de cosas detrás, y esta vez nos toca a nosotros poner el granito de arena.",
    puntos: [
      { t: "Para qué es", l: [
        "Materiales para la temporada 2027.",
        "Premios de la fiesta de fin de año.",
        "Colaborar con la actividad de todos los días."
      ]},
      { t: "Premios", l: [
        "1º premio: $700.000",
        "2º premio: $500.000",
        "3º premio: $230.000",
        "4º premio: $70.000"
      ]},
      { t: "Los troqueles", l: [
        "El sorteo se hace a la vieja usanza, con los troqueles.",
        "Guardá el troquel de cada rifa que vendas: sin troquel, esa rifa no entra en el sorteo."
      ]}
    ],
    cierre: "Cada rifa que vendemos no es un número más: es una ayuda que, entre todos, se convierte en más oportunidades para seguir haciendo lo que nos gusta. Es por el club, por la actividad y por todos nosotros.",
    wsp: "Hola! Quiero consultar por la rifa 2026 del club."
  },

  // Popup grande: se abre solo a los pocos segundos, una vez por visita (no se guarda nada, así
  // que vuelve si recargás) y desaparece solo pasada la fecha "hasta". Es para un anuncio
  // puntual y fuerte; la barra de "aviso" es para lo que tiene que estar a la vista todos los
  // días. No se abre si la dirección ya viene apuntando a una noticia. Con popup:null no se
  // muestra. Para verlo fuera de fecha: ?popup=1 en la dirección.
  popup: {
    hasta: "2026-12-18",
    encima: "Despedimos este 2026 juntos",
    titulo: "Fiesta de fin de año",
    dia: "18/12",
    hora: "19 hs",
    donde: "En el patio del club · Don Bosco 116, Bernal",
    para: "Para jugadores y familias del club",
    puntos: [
      "Premiaciones para todas las categorías",
      "Sorteos de indumentaria, merch y mucho más",
      "Sorteo de la Rifa de Fin de Año 2026",
      "Regalitos para jugadores"
    ],
    boton: "Ver todos los detalles",
    nota: "fiesta-fin-de-ano-2026"
  },

  /* --------- DATOS GENERALES DEL CLUB --------- */
  torneo: "Clausura 2026",

  // El Club de Beneficios queda escondido hasta que los cupones estén acordados con cada
  // comercio. Ponelo en true y aparece la sección, el link del menú y el del pie.
  mostrarBeneficios: false,

  contacto: {
    wsp: "5491151128153",                       // ⚠️ verificar
    tel: "11 5112 8153",                        // el mismo número, como se muestra en pantalla
    mail: "ateneodonboscohandball@gmail.com",
    ig: "https://instagram.com/adb.handball",
    comunidad: "https://chat.whatsapp.com/"      // ⚠️ pegar el link real de la comunidad
  },

  // Fixture sincronizado con FeMeBal (femebal.com/tournament-tracker) el 27/11/2026.
  // nombre: como lo llama el club · division: como lo llama FeMeBal (se muestra en la tabla).
  // jugadoras: el plantel que se vota como figura de la fecha (de LISTAS PRESENTISMO 2026).
  // Minis e Infantiles son formativas: van con jugadoras:[] y no entran en nada que sea por nombre.
  // nombresCortos: true muestra "Nombre A." en vez del nombre completo (Menores y Cadetas, que
  // igual no aparecen por nombre en ningún lado). De Juveniles para arriba, nombre y apellido.
  planteles: [
    { id:"mayores-a", nombre:"Primera damas", division:"Mayores · 1º División", dia:"Sábados", hora:"18:00", sponsor:"Franco Liontix", jugadoras:[
      "Luz Agüero", "Jazmin Alarcon", "Noelia Alcala", "Millaray Cocha", "Daniela Cristaldo", "Katia Cuomo", "Guadalupe Fernandez",
      "Julieta Gimenez", "Mora Lionti", "Carla Martinez", "Thayssa Montaly", "Barbara Ramirez",
      "Micaela Ramirez", "Valeria Trelles", "Justine Vargas", "Emilia Zarantonello",
      "Mia Badaracco"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Daniela Cristaldo":1, "Jazmin Alarcon":3, "Noelia Alcala":4, "Katia Cuomo":6, "Mora Lionti":7, "Mia Badaracco":8, "Emilia Zarantonello":9, "Micaela Ramirez":10, "Barbara Ramirez":14, "Carla Martinez":16, "Millaray Cocha":17, "Luz Agüero":19, "Valeria Trelles":20, "Guadalupe Fernandez":22, "Justine Vargas":23, "Julieta Gimenez":27, "Thayssa Montaly":28},
      goles:{"Daniela Cristaldo":1, "Jazmin Alarcon":6, "Noelia Alcala":48, "Katia Cuomo":21, "Mora Lionti":28, "Mia Badaracco":1, "Emilia Zarantonello":39, "Micaela Ramirez":58, "Barbara Ramirez":58, "Carla Martinez":2, "Millaray Cocha":33, "Luz Agüero":8, "Valeria Trelles":41, "Guadalupe Fernandez":9, "Justine Vargas":41, "Julieta Gimenez":1, "Thayssa Montaly":24},
      golesFecha:{
        "2026-08-08":{"Barbara Ramirez":4, "Emilia Zarantonello":2, "Micaela Ramirez":2, "Valeria Trelles":2, "Guadalupe Fernandez":2, "Thayssa Montaly":2, "Katia Cuomo":1, "Millaray Cocha":1, "Luz Agüero":1, "Justine Vargas":1},
        "2026-08-15":{"Micaela Ramirez":8, "Emilia Zarantonello":5, "Katia Cuomo":4, "Barbara Ramirez":4, "Valeria Trelles":3, "Justine Vargas":3, "Millaray Cocha":1, "Luz Agüero":1, "Thayssa Montaly":1},
        "2026-08-22":{"Justine Vargas":4, "Millaray Cocha":3, "Noelia Alcala":2, "Katia Cuomo":2, "Emilia Zarantonello":2, "Micaela Ramirez":2, "Thayssa Montaly":2, "Barbara Ramirez":1, "Carla Martinez":1, "Valeria Trelles":1, "Guadalupe Fernandez":1},
        "2026-08-29":{"Barbara Ramirez":10, "Valeria Trelles":7, "Noelia Alcala":4, "Emilia Zarantonello":4, "Micaela Ramirez":4, "Luz Agüero":2, "Justine Vargas":2, "Thayssa Montaly":2, "Katia Cuomo":1},
        "2026-09-05":{"Micaela Ramirez":7, "Millaray Cocha":6, "Noelia Alcala":3, "Mora Lionti":3, "Barbara Ramirez":3, "Valeria Trelles":3, "Emilia Zarantonello":2, "Luz Agüero":2, "Guadalupe Fernandez":2, "Katia Cuomo":1, "Justine Vargas":1, "Thayssa Montaly":1},
        "2026-09-12":{"Emilia Zarantonello":8, "Mora Lionti":4, "Justine Vargas":4, "Noelia Alcala":3, "Millaray Cocha":2, "Valeria Trelles":2, "Thayssa Montaly":2, "Katia Cuomo":1, "Micaela Ramirez":1, "Guadalupe Fernandez":1},
        "2026-09-19":{"Emilia Zarantonello":9, "Justine Vargas":6, "Barbara Ramirez":5, "Noelia Alcala":3, "Katia Cuomo":3, "Mora Lionti":2, "Micaela Ramirez":1, "Carla Martinez":1, "Valeria Trelles":1, "Guadalupe Fernandez":1, "Thayssa Montaly":1},
        "2026-09-25":{"Micaela Ramirez":7, "Valeria Trelles":4, "Barbara Ramirez":3, "Noelia Alcala":2, "Emilia Zarantonello":2, "Justine Vargas":2, "Thayssa Montaly":2, "Katia Cuomo":1, "Julieta Gimenez":1},
        "2026-10-03":{"Noelia Alcala":6, "Mora Lionti":6, "Barbara Ramirez":5, "Micaela Ramirez":4, "Valeria Trelles":3, "Justine Vargas":3, "Emilia Zarantonello":2, "Luz Agüero":1, "Guadalupe Fernandez":1},
        "2026-10-17":{"Barbara Ramirez":6, "Noelia Alcala":4, "Emilia Zarantonello":3, "Millaray Cocha":3, "Justine Vargas":3, "Micaela Ramirez":2, "Valeria Trelles":1},
        "2026-10-24":{"Millaray Cocha":9, "Micaela Ramirez":8, "Katia Cuomo":5, "Noelia Alcala":4, "Barbara Ramirez":4, "Mora Lionti":3, "Valeria Trelles":3, "Justine Vargas":3, "Jazmin Alarcon":2, "Thayssa Montaly":2, "Guadalupe Fernandez":1},
        "2026-10-31":{"Noelia Alcala":5, "Micaela Ramirez":3, "Barbara Ramirez":3, "Mora Lionti":2, "Millaray Cocha":2, "Valeria Trelles":2, "Justine Vargas":2, "Thayssa Montaly":2},
        "2026-11-07":{"Valeria Trelles":4, "Justine Vargas":4, "Mora Lionti":3, "Thayssa Montaly":3, "Noelia Alcala":2, "Micaela Ramirez":2, "Barbara Ramirez":2, "Millaray Cocha":2, "Jazmin Alarcon":1, "Katia Cuomo":1},
        "2026-11-13":{"Noelia Alcala":6, "Micaela Ramirez":4, "Thayssa Montaly":3, "Mora Lionti":2, "Millaray Cocha":2, "Valeria Trelles":2, "Jazmin Alarcon":1, "Justine Vargas":1},
        "2026-11-21":{"Barbara Ramirez":8, "Noelia Alcala":4, "Mora Lionti":3, "Micaela Ramirez":3, "Valeria Trelles":3, "Jazmin Alarcon":2, "Millaray Cocha":2, "Justine Vargas":2, "Daniela Cristaldo":1, "Katia Cuomo":1, "Mia Badaracco":1, "Luz Agüero":1, "Thayssa Montaly":1}
      }, partidos:[
      {f:"2026-08-08",c:"V",r:"Talleres",h:"19:45",g:"18-30"},{f:"2026-08-15",c:"L",r:"San Fernando",g:"30-25"},
      {f:"2026-08-22",c:"V",r:"Dorrego",h:"16:15",g:"21-21"},{f:"2026-08-29",c:"L",r:"Dep. Laferrere",h:"19:45",g:"36-26"},
      {f:"2026-09-05",c:"V",r:"AFALP",g:"34-21"},{f:"2026-09-12",c:"L",r:"Ferro Carril Oeste",h:"19:45",g:"28-24"},
      {f:"2026-09-19",c:"V",r:"Polvorines",g:"33-26"},{f:"2026-09-25",c:"L",r:"Sagrado Corazón",h:"20:00",g:"24-28",sede:"la Casa del Handball"},
      {f:"2026-10-03",c:"V",r:"All Boys",g:"31-26"},{f:"2026-10-17",c:"L",r:"Vicente López",h:"19:45",g:"22-22"},
      {f:"2026-10-24",c:"V",r:"Temperley",g:"44-24"},{f:"2026-10-31",c:"V",r:"Villa Ballester",h:"19:45",g:"21-12"},
      {f:"2026-11-07",c:"L",r:"Argentinos Juniors",h:"19:45",g:"24-26"},{f:"2026-11-13",c:"V",r:"Secla",h:"20:00",g:"21-20",sede:"la Casa del Handball"},
      {f:"2026-11-21",c:"L",r:"Muñiz",h:"19:45",g:"32-26"}
    ], tabla:[
      [1,"Polvorines",41,15,13,0,2,452,407],
      [2,"Dorrego",37,15,10,2,3,409,331],
      [3,"Ateneo Don Bosco",37,15,10,2,3,419,357],
      [4,"Vicente López",36,15,10,1,4,402,369],
      [5,"Talleres",34,15,9,1,5,419,367],
      [6,"Ferro Carril Oeste",34,15,9,1,5,428,372],
      [7,"Sagrado Corazón",33,15,8,2,5,429,408],
      [8,"All Boys",32,15,8,1,6,399,400],
      [9,"Argentinos Juniors",30,15,7,1,7,380,397],
      [10,"Secla",29,15,5,4,6,369,367],
      [11,"Villa Ballester",29,15,7,0,8,326,339],
      [12,"AFALP",25,15,5,0,10,394,418],
      [13,"Muñiz",23,15,4,0,11,361,403],
      [14,"San Fernando",21,15,3,0,12,337,382],
      [15,"Dep. Laferrere",20,15,2,1,12,407,518],
      [16,"Temperley",19,15,2,0,13,356,452]
    ]},
    { id:"mayores-b", nombre:"Tercera damas", division:"Mayores · 3º División", dia:"Sábados", hora:"18:00", sponsor:"Supermercado Magdalena", jugadoras:[
      "Ariana Acosta", "Paula Ayala", "Mia Badaracco", "Marina Chazarreta", "Ariana Cuervo Diaz",
      "Sofía Deker", "Julieta Di Bona", "Cecilia Esquivel", "Paula Glisciak", "Camila Gomez", "Camila Hermosid",
      "Patricia Marsicovetere", "Sofia Marsicovetere", "Julieta Mercado", "Zoe Rodriguez", "Ariana Veiga",
      "Brenda Velozo",
      "Ariana Raminger", "Catalina Ravazzano", "Renata Giachello", "Milagros Mosqueda",
      "Julieta Antero"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Ariana Veiga":1, "Jazmin Alarcon":4, "Julieta Antero":4, "Sofia Marsicovetere":7, "Renata Giachello":9, "Zoe Rodriguez":11, "Cecilia Esquivel":14, "Ariana Raminger":15, "Milagros Mosqueda":15, "Marina Chazarreta":16, "Camila Gomez":16, "Ariana Cuervo Diaz":17, "Julieta Di Bona":18, "Brenda Velozo":19, "Paula Ayala":20, "Julieta Mercado":21, "Paula Glisciak":22, "Mia Badaracco":25, "Ariana Acosta":26, "Catalina Ravazzano":30, "Camila Hermosid":33},
      goles:{"Jazmin Alarcon":15, "Sofia Marsicovetere":18, "Renata Giachello":16, "Zoe Rodriguez":23, "Cecilia Esquivel":12, "Ariana Raminger":16, "Milagros Mosqueda":6, "Camila Gomez":1, "Ariana Cuervo Diaz":10, "Julieta Di Bona":16, "Brenda Velozo":16, "Paula Ayala":15, "Julieta Mercado":41, "Paula Glisciak":57, "Mia Badaracco":23, "Ariana Acosta":57, "Catalina Ravazzano":2, "Camila Hermosid":18},
      golesFecha:{
        "2026-08-08":{"Ariana Acosta":6, "Ariana Raminger":5, "Zoe Rodriguez":4, "Mia Badaracco":3, "Julieta Di Bona":2, "Paula Glisciak":2, "Julieta Mercado":1, "Camila Hermosid":1},
        "2026-08-17":{"Mia Badaracco":4, "Paula Glisciak":3, "Ariana Acosta":3, "Julieta Mercado":2, "Sofia Marsicovetere":2, "Zoe Rodriguez":1, "Ariana Raminger":1, "Julieta Di Bona":1, "Brenda Velozo":1, "Catalina Ravazzano":1},
        "2026-08-22":{"Zoe Rodriguez":4, "Sofia Marsicovetere":2, "Ariana Raminger":2, "Julieta Di Bona":2, "Paula Glisciak":2, "Mia Badaracco":2, "Ariana Cuervo Diaz":1, "Julieta Mercado":1, "Ariana Acosta":1, "Catalina Ravazzano":1},
        "2026-08-29":{"Julieta Mercado":9, "Mia Badaracco":4, "Paula Glisciak":3, "Jazmin Alarcon":2, "Camila Hermosid":2, "Cecilia Esquivel":1, "Ariana Cuervo Diaz":1, "Julieta Di Bona":1, "Brenda Velozo":1, "Ariana Acosta":1},
        "2026-09-05":{"Ariana Acosta":5, "Zoe Rodriguez":3, "Paula Glisciak":2, "Mia Badaracco":2, "Jazmin Alarcon":1, "Julieta Di Bona":1, "Julieta Mercado":1},
        "2026-09-12":{"Julieta Mercado":5, "Ariana Acosta":5, "Paula Glisciak":4, "Julieta Di Bona":3, "Cecilia Esquivel":2, "Milagros Mosqueda":2, "Camila Hermosid":2, "Jazmin Alarcon":1},
        "2026-09-19":{"Ariana Acosta":6, "Paula Glisciak":5, "Zoe Rodriguez":4, "Cecilia Esquivel":3, "Ariana Cuervo Diaz":3, "Julieta Mercado":3, "Camila Hermosid":3, "Jazmin Alarcon":2, "Renata Giachello":2, "Paula Ayala":2, "Milagros Mosqueda":1, "Julieta Di Bona":1, "Brenda Velozo":1},
        "2026-09-24":{"Paula Glisciak":5, "Julieta Mercado":4, "Ariana Acosta":3, "Cecilia Esquivel":1, "Camila Gomez":1, "Brenda Velozo":1},
        "2026-09-26":{"Ariana Acosta":7, "Paula Glisciak":5, "Brenda Velozo":4, "Julieta Mercado":4, "Mia Badaracco":4, "Zoe Rodriguez":3, "Jazmin Alarcon":2, "Paula Ayala":2, "Ariana Cuervo Diaz":1, "Julieta Di Bona":1, "Camila Hermosid":1},
        "2026-10-03":{"Ariana Acosta":7, "Ariana Cuervo Diaz":4, "Julieta Mercado":4, "Paula Ayala":3, "Sofia Marsicovetere":2, "Renata Giachello":2, "Ariana Raminger":2, "Camila Hermosid":2, "Jazmin Alarcon":1, "Mia Badaracco":1},
        "2026-10-17":{"Ariana Acosta":8, "Jazmin Alarcon":6, "Paula Glisciak":4, "Sofia Marsicovetere":2, "Cecilia Esquivel":2, "Mia Badaracco":2, "Renata Giachello":1, "Ariana Raminger":1, "Julieta Mercado":1},
        "2026-10-31":{"Sofia Marsicovetere":4, "Julieta Mercado":4, "Milagros Mosqueda":3, "Ariana Raminger":2, "Paula Glisciak":2, "Ariana Acosta":2, "Mia Badaracco":1, "Camila Hermosid":1},
        "2026-11-07":{"Paula Glisciak":8, "Paula Ayala":4, "Julieta Di Bona":2, "Julieta Mercado":2, "Ariana Acosta":2, "Sofia Marsicovetere":1, "Ariana Raminger":1, "Camila Hermosid":1, "Brenda Velozo":1},
        "2026-11-14":{"Renata Giachello":7, "Paula Glisciak":5, "Sofia Marsicovetere":3, "Brenda Velozo":3, "Zoe Rodriguez":2, "Camila Hermosid":2, "Cecilia Esquivel":1, "Julieta Di Bona":1, "Paula Ayala":1, "Ariana Acosta":1},
        "2026-11-21":{"Paula Glisciak":7, "Renata Giachello":4, "Brenda Velozo":4, "Paula Ayala":3, "Camila Hermosid":3, "Sofia Marsicovetere":2, "Zoe Rodriguez":2, "Cecilia Esquivel":2, "Ariana Raminger":2, "Martina Gomez":2, "Julieta Di Bona":1}
      }, partidos:[
      {f:"2026-08-08",c:"V",r:"Campana Boat Club",g:"24-25"},{f:"2026-08-17",c:"L",r:"Almirante Brown",g:"19-25",sede:"la Casa del Handball"},
      {f:"2026-08-22",c:"V",r:"Boca Juniors",h:"19:45",g:"18-21"},{f:"2026-08-29",c:"L",r:"AFALP",g:"25-32"},
      {f:"2026-09-05",c:"V",r:"Argentinos Juniors",h:"19:45",g:"15-14"},{f:"2026-09-12",c:"L",r:"Huracán de San Justo",g:"24-22"},
      {f:"2026-09-19",c:"V",r:"Independiente",g:"36-20"},{f:"2026-09-26",c:"L",r:"Querandí",g:"34-25"},{f:"2026-10-03",c:"V",r:"Defensores de Moreno",g:"28-22"},
      {f:"2026-10-17",c:"L",r:"Mariano Acosta",g:"27-22"},{f:"2026-09-24",c:"L",r:"San Telmo",h:"21:15",g:"15-21"},
      {f:"2026-10-31",c:"V",r:"Nueva Chicago",h:"19:45",g:"19-26"},{f:"2026-11-07",c:"L",r:"Secla",g:"22-21"},
      {f:"2026-11-14",c:"V",r:"Colegio del Parque",g:"26-30"},{f:"2026-11-21",c:"L",r:"Cedem Caseros",g:"32-22"}
    ], tabla:[
      [1,"Querandí",39,15,12,0,3,422,363],
      [2,"Colegio del Parque",39,15,12,0,3,459,349],
      [3,"Mariano Acosta",38,15,11,1,3,373,322],
      [4,"Nueva Chicago",38,15,10,3,2,381,331],
      [5,"Campana Boat Club",35,15,9,2,4,368,363],
      [6,"Almirante Brown",33,15,9,0,6,433,394],
      [7,"San Telmo",32,15,8,1,6,391,361],
      [8,"Argentinos Juniors",32,15,8,1,6,330,329],
      [9,"Ateneo Don Bosco",31,15,8,0,7,364,348],
      [10,"Secla",30,15,7,1,7,325,307],
      [11,"Independiente",25,15,4,2,9,341,398],
      [12,"Boca Juniors",25,15,5,0,10,350,373],
      [13,"Huracán de San Justo",23,15,4,0,11,332,387],
      [14,"Cedem Caseros",22,15,3,1,11,335,387],
      [15,"AFALP",20,15,3,0,11,344,417],
      [16,"Defensores de Moreno",17,15,1,0,14,310,429]
    ]},
    // competencia:false (de Cadetas para abajo, decisión del coordinador): sin votación de la
    // figura, sin prode y sin goleadoras. Los dorsales quedan igual, son datos del plantel.
    // Inferiores damas es una tira: Minis, Infantiles, Menores, Cadetas, Juveniles y Juniors
    // juegan el mismo día en el mismo lugar, todas de local o todas de visitante, cada una
    // a su hora. Fixture, horarios y resultados vienen de FeMeBal (división C); Minis no
    // compite en FeMeBal y copia las fechas. Sin "sponsor", el marcador no muestra presentador.
    // Campos de cada partido: f fecha · c L/V/libre · r rival · h hora (si difiere de la del
    // plantel) · g resultado "nuestros-de ellos" cuando ya se jugó · sede: dónde se juega si no es
    // Don Bosco 116 siendo locales (la Casa del Handball de FeMeBal: cada categoría juega una fecha ahí).
    // tabla: posiciones del torneo, una fila por equipo:
    // [puesto, equipo, puntos, jugados, ganados, empatados, perdidos, goles a favor, en contra].
    { id:"minis", competencia:false, nombre:"Minis", dia:"Domingos", hora:"10:30",   // ⚠️ confirmar horario de Minis (no está en FeMeBal)
      nombresCortos:true, jugadoras:[], partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto"},{f:"2026-08-16",c:"L",r:"Independiente"},{f:"2026-08-23",c:"V",r:"Colegio Ward"},
      {f:"2026-08-30",c:"L",r:"Boca Juniors"},{f:"2026-09-06",c:"V",r:"Banfield"},{f:"2026-09-13",c:"L",r:"Villa Modelo"},
      {f:"2026-09-20",c:"V",r:"Vélez Sarsfield"},{f:"2026-09-27",c:"L",r:"Cedem Caseros"},{f:"2026-10-04",c:"V",r:"Hurlingham"},
      {f:"2026-10-11",c:"L",r:"La Patriada"},{f:"2026-10-25",c:"V",r:"Muñiz"},{f:"2026-11-01",c:"L",r:"Polvorines"},
      {f:"2026-11-08",c:"V",r:"C.I.D. Moreno"},{f:"2026-11-15",c:"V",r:"Sagrado Corazón"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo"}
    ]},
    { id:"infantiles", competencia:false, nombre:"Infantiles", division:"Infantiles · División C", dia:"Domingos", hora:"10:30",
      nombresCortos:true, jugadoras:[], partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto",g:"35-15"},{f:"2026-08-16",c:"L",r:"Independiente",g:"27-7"},
      {f:"2026-08-23",c:"V",r:"Colegio Ward",g:"15-21"},{f:"2026-08-30",c:"L",r:"Boca Juniors",g:"21-12"},{f:"2026-09-06",c:"V",r:"Banfield",g:"27-20"},
      {f:"2026-09-13",c:"L",r:"Villa Modelo",g:"32-13"},{f:"2026-09-20",c:"V",r:"Vélez Sarsfield",g:"23-8"},
      {f:"2026-09-27",c:"L",r:"Cedem Caseros",g:"32-6"},{f:"2026-10-04",c:"V",r:"Hurlingham",g:"34-14"},{f:"2026-10-11",c:"L",r:"La Patriada",g:"26-22"},
      {f:"2026-10-25",c:"V",r:"Muñiz",g:"21-22"},{f:"2026-11-01",c:"L",r:"Polvorines",g:"31-7"},{f:"2026-11-08",c:"V",r:"C.I.D. Moreno",h:"09:30",g:"14-14"},
      {f:"2026-11-15",c:"V",r:"Sagrado Corazón",g:"16-23"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo",g:"34-21"}
    ], tabla:[
      [1,"Sagrado Corazón",45,15,15,0,0,393,176],
      [2,"C.I.D. Moreno",40,15,12,1,2,317,261],
      [3,"Colegio Ward",38,15,11,1,3,326,236],
      [4,"Ateneo Don Bosco",38,15,11,1,3,388,225],
      [5,"Muñiz",37,15,11,0,4,384,310],
      [6,"La Patriada",37,15,11,0,4,365,293],
      [7,"Polvorines",35,15,10,0,5,278,263],
      [8,"Banfield",29,15,7,0,8,383,340],
      [9,"Estrella de Boedo",29,15,6,2,7,367,348],
      [10,"Hurlingham",29,15,7,0,8,292,313],
      [11,"Boca Juniors",26,15,5,1,9,292,327],
      [12,"Independiente",25,15,5,0,10,268,297],
      [13,"Villa Modelo",21,15,3,0,12,295,411],
      [14,"Vélez Sarsfield",19,15,2,0,13,227,354],
      [15,"Cedem Caseros",16,15,0,1,14,200,394],
      [16,"Círculo de Villa Devoto",16,15,0,1,14,264,491]
    ] },
    { id:"menores", competencia:false, nombre:"Menores", division:"Menores · División C", dia:"Domingos", hora:"11:30",
      nombresCortos:true, jugadoras:[
      "Martina Antero", "Sofia Ballares", "Matilda Barrera", "Victoria Bassi", "Celeste Bello",
      "Pilar Bustamante", "Mia Calo", "Macarena De León", "Guillemina Fortunato", "Emilia Greco",
      "Celina Kronemberg", "Victoria Kyanco", "Valentina Manchi", "Luana Martinez", "Helena Paz",
      "Martina Rosales", "Lupe Sosa", "Nina Stambullian", "Isabella Stoll", "Agustina Villa", "Julieta Villa",
      "Serena Zabatta",
      "Amanda D'Urzo"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Isabella Stoll":1, "Martina Rosales":2, "Celina Kronemberg":3, "Sofia Ballares":4, "Serena Zabatta":5, "Nina Stambullian":6, "Celeste Bello":7, "Valentina Manchi":8, "Victoria Kyanco":9, "Matilda Barrera":10, "Guillemina Fortunato":11, "Mia Calo":14, "Luana Martinez":15, "Amanda D'Urzo":16, "Helena Paz":17, "Julieta Villa":18, "Emilia Greco":19, "Martina Antero":20},
      goles:{"Martina Rosales":14, "Celina Kronemberg":22, "Sofia Ballares":10, "Serena Zabatta":58, "Nina Stambullian":1, "Celeste Bello":3, "Valentina Manchi":9, "Victoria Kyanco":32, "Matilda Barrera":2, "Guillemina Fortunato":50, "Mia Calo":53, "Luana Martinez":5, "Helena Paz":12, "Emilia Greco":112, "Martina Antero":31},
      golesFecha:{
        "2026-08-09":{"Emilia Greco":7, "Guillemina Fortunato":4, "Serena Zabatta":3, "Victoria Kyanco":3, "Martina Antero":3, "Helena Paz":2, "Celina Kronemberg":1, "Valentina Manchi":1, "Luana Martinez":1},
        "2026-08-16":{"Emilia Greco":5, "Serena Zabatta":4, "Mia Calo":4, "Victoria Kyanco":3, "Martina Antero":3, "Guillemina Fortunato":2, "Luana Martinez":1, "Helena Paz":1},
        "2026-08-23":{"Emilia Greco":6, "Guillemina Fortunato":4, "Serena Zabatta":3, "Mia Calo":3, "Victoria Kyanco":2, "Martina Antero":2, "Nina Stambullian":1, "Valentina Manchi":1},
        "2026-08-30":{"Emilia Greco":10, "Serena Zabatta":5, "Guillemina Fortunato":4, "Mia Calo":4, "Victoria Kyanco":2, "Celina Kronemberg":1},
        "2026-09-06":{"Emilia Greco":8, "Celina Kronemberg":6, "Guillemina Fortunato":4, "Serena Zabatta":3, "Victoria Kyanco":3, "Martina Antero":3, "Mia Calo":2, "Valentina Manchi":1, "Luana Martinez":1},
        "2026-09-13":{"Emilia Greco":12, "Mia Calo":8, "Serena Zabatta":6, "Celina Kronemberg":4, "Guillemina Fortunato":3, "Martina Antero":3, "Valentina Manchi":2, "Victoria Kyanco":2, "Helena Paz":2, "Luana Martinez":1},
        "2026-09-20":{"Emilia Greco":9, "Guillemina Fortunato":5, "Serena Zabatta":4, "Valentina Manchi":2, "Martina Rosales":1, "Victoria Kyanco":1, "Mia Calo":1, "Helena Paz":1, "Martina Antero":1},
        "2026-09-27":{"Serena Zabatta":7, "Emilia Greco":6, "Victoria Kyanco":3, "Mia Calo":3, "Martina Rosales":2, "Celeste Bello":1, "Valentina Manchi":1, "Guillemina Fortunato":1, "Luana Martinez":1, "Helena Paz":1, "Martina Antero":1},
        "2026-10-04":{"Guillemina Fortunato":6, "Martina Antero":4, "Victoria Kyanco":3, "Serena Zabatta":3, "Celina Kronemberg":2, "Emilia Greco":2, "Mia Calo":1},
        "2026-10-11":{"Emilia Greco":10, "Mia Calo":5, "Sofia Ballares":4, "Serena Zabatta":3, "Celina Kronemberg":2, "Celeste Bello":2, "Guillemina Fortunato":2, "Martina Antero":2, "Helena Paz":1},
        "2026-10-25":{"Emilia Greco":12, "Serena Zabatta":4, "Martina Rosales":3, "Mia Calo":3, "Sofia Ballares":2, "Victoria Kyanco":2, "Guillemina Fortunato":2, "Martina Antero":2, "Celina Kronemberg":1, "Matilda Barrera":1},
        "2026-11-01":{"Emilia Greco":10, "Mia Calo":4, "Martina Rosales":3, "Serena Zabatta":3, "Guillemina Fortunato":3, "Celina Kronemberg":2, "Victoria Kyanco":2, "Martina Antero":2, "Sofia Ballares":1, "Helena Paz":1},
        "2026-11-08":{"Mia Calo":8, "Emilia Greco":7, "Serena Zabatta":6, "Martina Rosales":3, "Guillemina Fortunato":3, "Celina Kronemberg":2, "Martina Antero":2, "Matilda Barrera":1, "Helena Paz":1},
        "2026-11-15":{"Guillemina Fortunato":4, "Mia Calo":4, "Victoria Kyanco":3, "Martina Antero":3, "Emilia Greco":2, "Sofia Ballares":1, "Serena Zabatta":1},
        "2026-11-22":{"Emilia Greco":6, "Serena Zabatta":3, "Victoria Kyanco":3, "Guillemina Fortunato":3, "Mia Calo":3, "Martina Rosales":2, "Sofia Ballares":2, "Helena Paz":2, "Celina Kronemberg":1, "Valentina Manchi":1}
      }, partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto",g:"25-19"},{f:"2026-08-16",c:"L",r:"Independiente",g:"23-29"},
      {f:"2026-08-23",c:"V",r:"Colegio Ward",g:"22-37"},{f:"2026-08-30",c:"L",r:"Boca Juniors",g:"26-23"},{f:"2026-09-06",c:"V",r:"Banfield",g:"31-19"},
      {f:"2026-09-13",c:"L",r:"Villa Modelo",g:"43-23"},{f:"2026-09-20",c:"V",r:"Vélez Sarsfield",g:"25-24"},
      {f:"2026-09-27",c:"L",r:"Cedem Caseros",g:"27-22"},{f:"2026-10-04",c:"V",r:"Hurlingham",g:"21-23"},{f:"2026-10-11",c:"L",r:"La Patriada",g:"31-44"},
      {f:"2026-10-25",c:"V",r:"Muñiz",g:"32-23"},{f:"2026-11-01",c:"L",r:"Polvorines",g:"31-16"},{f:"2026-11-08",c:"V",r:"C.I.D. Moreno",h:"10:30",g:"33-27"},
      {f:"2026-11-15",c:"V",r:"Sagrado Corazón",g:"18-14"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo",g:"26-19"}
    ], tabla:[
      [1,"Independiente",45,15,15,0,0,482,270],
      [2,"Colegio Ward",43,15,14,0,1,495,277],
      [3,"La Patriada",41,15,13,0,2,522,336],
      [4,"Ateneo Don Bosco",37,15,11,0,4,414,362],
      [5,"C.I.D. Moreno",34,15,9,1,5,344,325],
      [6,"Vélez Sarsfield",34,15,9,1,5,345,325],
      [7,"Estrella de Boedo",31,15,7,2,6,360,365],
      [8,"Sagrado Corazón",30,15,7,1,7,336,289],
      [9,"Boca Juniors",29,15,6,2,7,300,323],
      [10,"Polvorines",28,15,6,1,8,250,278],
      [11,"Hurlingham",26,15,4,3,8,328,377],
      [12,"Cedem Caseros",26,15,5,1,9,291,345],
      [13,"Muñiz",21,15,3,0,12,283,388],
      [14,"Banfield",19,15,2,0,13,296,411],
      [15,"Villa Modelo",19,15,2,0,13,301,487],
      [16,"Círculo de Villa Devoto",17,15,1,0,14,247,436]
    ] },
    { id:"cadetas", competencia:false, nombre:"Cadetas", division:"Cadetes · División C", dia:"Domingos", hora:"13:00",
      nombresCortos:true, jugadoras:[
      "Luciana Chiesa", "Abril Coria", "Isabella Greco", "Emilia Juarez Leikam", "Ema Rosello", "Maria Eugenia Rotta",
      "Victoria Kyanko", "Emilia Greco", "Guillermina Fortunato", "Serena Zabatta", "Mia Calo"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Guillermina Fortunato":11, "Luciana Chiesa":15, "Abril Coria":16, "Serena Zabatta":20, "Emilia Greco":22, "Emilia Juarez Leikam":24, "Ema Rosello":25, "Victoria Kyanko":26, "Isabella Greco":27, "Mia Calo":28, "Maria Eugenia Rotta":32},
      goles:{"Guillermina Fortunato":20, "Luciana Chiesa":14, "Serena Zabatta":8, "Emilia Greco":83, "Emilia Juarez Leikam":19, "Ema Rosello":16, "Victoria Kyanko":18, "Isabella Greco":99, "Mia Calo":10, "Maria Eugenia Rotta":29},
      golesFecha:{
        "2026-08-09":{"Isabella Greco":8, "Emilia Greco":6, "Luciana Chiesa":4, "Guillermina Fortunato":2, "Victoria Kyanko":1},
        "2026-08-16":{"Luciana Chiesa":4, "Isabella Greco":4, "Serena Zabatta":2, "Mia Calo":2, "Maria Eugenia Rotta":2, "Emilia Juarez Leikam":1, "Ema Rosello":1, "Victoria Kyanko":1},
        "2026-08-23":{"Emilia Greco":5, "Isabella Greco":4, "Ema Rosello":3, "Luciana Chiesa":1, "Serena Zabatta":1, "Emilia Juarez Leikam":1, "Victoria Kyanko":1, "Maria Eugenia Rotta":1},
        "2026-08-30":{"Isabella Greco":8, "Emilia Greco":6, "Ema Rosello":3, "Luciana Chiesa":2, "Mia Calo":1},
        "2026-09-06":{"Isabella Greco":7, "Emilia Juarez Leikam":4, "Emilia Greco":3, "Luciana Chiesa":1, "Ema Rosello":1},
        "2026-09-13":{"Emilia Greco":9, "Isabella Greco":9, "Victoria Kyanko":4, "Guillermina Fortunato":2, "Ema Rosello":1, "Maria Eugenia Rotta":1},
        "2026-09-20":{"Emilia Greco":5, "Victoria Kyanko":4, "Guillermina Fortunato":2, "Emilia Juarez Leikam":2, "Isabella Greco":2, "Ema Rosello":1, "Maria Eugenia Rotta":1},
        "2026-09-27":{"Isabella Greco":10, "Emilia Greco":4, "Ema Rosello":2, "Maria Eugenia Rotta":2, "Guillermina Fortunato":1, "Emilia Juarez Leikam":1, "Mia Calo":1},
        "2026-10-04":{"Isabella Greco":7, "Victoria Kyanko":3, "Maria Eugenia Rotta":3, "Serena Zabatta":2, "Emilia Greco":1, "Emilia Juarez Leikam":1},
        "2026-10-11":{"Isabella Greco":12, "Emilia Greco":9, "Maria Eugenia Rotta":4, "Guillermina Fortunato":3, "Serena Zabatta":2, "Emilia Juarez Leikam":1, "Ema Rosello":1},
        "2026-10-25":{"Emilia Greco":7, "Isabella Greco":5, "Mia Calo":3, "Emilia Juarez Leikam":3, "Victoria Kyanko":3},
        "2026-11-01":{"Emilia Greco":9, "Isabella Greco":6, "Maria Eugenia Rotta":5, "Guillermina Fortunato":3, "Mia Calo":3, "Ema Rosello":1},
        "2026-11-08":{"Emilia Greco":10, "Isabella Greco":10, "Guillermina Fortunato":4, "Maria Eugenia Rotta":2, "Ema Rosello":1},
        "2026-11-15":{"Emilia Juarez Leikam":4, "Guillermina Fortunato":3, "Emilia Greco":3, "Isabella Greco":3, "Maria Eugenia Rotta":3, "Serena Zabatta":1, "Ema Rosello":1},
        "2026-11-22":{"Emilia Greco":6, "Maria Eugenia Rotta":5, "Isabella Greco":4, "Luciana Chiesa":2, "Emilia Juarez Leikam":1, "Victoria Kyanko":1}
      }, partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto",g:"21-19"},{f:"2026-08-16",c:"L",r:"Independiente",g:"17-30"},
      {f:"2026-08-23",c:"V",r:"Colegio Ward",g:"17-25"},{f:"2026-08-30",c:"L",r:"Boca Juniors",g:"20-24"},{f:"2026-09-06",c:"V",r:"Banfield",g:"16-19"},
      {f:"2026-09-13",c:"L",r:"Villa Modelo",g:"26-31"},{f:"2026-09-20",c:"V",r:"Vélez Sarsfield",g:"17-25"},
      {f:"2026-09-27",c:"L",r:"Cedem Caseros",g:"21-28"},{f:"2026-10-04",c:"V",r:"Hurlingham",g:"17-22"},{f:"2026-10-11",c:"L",r:"La Patriada",g:"32-33"},
      {f:"2026-10-25",c:"V",r:"Muñiz",g:"21-29"},{f:"2026-11-01",c:"L",r:"Polvorines",g:"27-21"},{f:"2026-11-08",c:"V",r:"C.I.D. Moreno",h:"12:00",g:"27-29"},
      {f:"2026-11-15",c:"V",r:"Sagrado Corazón",g:"18-27"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo",g:"19-26"}
    ], tabla:[
      [1,"Banfield",42,15,13,1,1,322,266],
      [2,"Sagrado Corazón",37,15,10,2,3,384,342],
      [3,"Cedem Caseros",36,15,9,3,3,383,315],
      [4,"Independiente",36,15,10,1,4,329,285],
      [5,"Villa Modelo",35,15,10,0,5,367,331],
      [6,"Vélez Sarsfield",32,15,8,1,6,275,283],
      [7,"C.I.D. Moreno",31,15,8,0,7,345,346],
      [8,"Colegio Ward",29,15,6,2,7,313,323],
      [9,"Muñiz",29,15,7,0,8,284,299],
      [10,"Hurlingham",28,15,6,1,8,294,292],
      [11,"Polvorines",28,15,5,3,7,325,339],
      [12,"La Patriada",27,15,6,0,9,300,333],
      [13,"Círculo de Villa Devoto",25,15,5,0,10,334,339],
      [14,"Estrella de Boedo",23,15,4,0,11,331,355],
      [15,"Boca Juniors",23,15,4,0,11,235,301],
      [16,"Ateneo Don Bosco",19,15,2,0,13,316,388]
    ] },
    { id:"juveniles", nombre:"Juveniles", division:"Juveniles · División C", dia:"Domingos", hora:"14:30",
      jugadoras:[
      "Julieta Antero", "Valentina Antero", "Camila Dib", "Uma Estanga", "Angela Farias",
      "Renata Giachello", "Martina Gomez", "Isabella Scarfo", "Luciana Toledo",
      "Antonella D'Urzo", "Isabella Greco", "Luciana Chiesa Hornung", "Maria Rotta",
      "Ema Rosello"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Julieta Antero":1, "Antonella D'Urzo":5, "Ema Rosello":5, "Isabella Scarfo":7, "Martina Gomez":11, "Isabella Greco":14, "Angela Farias":16, "Renata Giachello":17, "Uma Estanga":18, "Luciana Toledo":21, "Luciana Chiesa Hornung":22, "Maria Rotta":22, "Camila Dib":24, "Valentina Antero":28},
      goles:{"Antonella D'Urzo":7, "Ema Rosello":1, "Martina Gomez":53, "Isabella Greco":18, "Renata Giachello":96, "Uma Estanga":47, "Luciana Toledo":71, "Luciana Chiesa Hornung":3, "Maria Rotta":3, "Camila Dib":6, "Valentina Antero":44},
      golesFecha:{
        "2026-08-09":{"Renata Giachello":8, "Uma Estanga":5, "Valentina Antero":2, "Isabella Greco":1, "Luciana Toledo":1},
        "2026-08-16":{"Martina Gomez":5, "Uma Estanga":4, "Renata Giachello":3, "Luciana Toledo":3, "Isabella Greco":3, "Luciana Chiesa Hornung":2},
        "2026-08-23":{"Renata Giachello":8, "Martina Gomez":7, "Luciana Toledo":4, "Valentina Antero":3, "Uma Estanga":2},
        "2026-08-30":{"Luciana Toledo":7, "Renata Giachello":5, "Valentina Antero":5, "Martina Gomez":3, "Camila Dib":1},
        "2026-09-06":{"Martina Gomez":5, "Uma Estanga":4, "Renata Giachello":3, "Luciana Toledo":3, "Valentina Antero":3, "Camila Dib":1},
        "2026-09-13":{"Renata Giachello":8, "Luciana Toledo":5, "Martina Gomez":4, "Antonella D'Urzo":2, "Isabella Greco":1, "Maria Rotta":1},
        "2026-09-20":{"Renata Giachello":11, "Uma Estanga":7, "Valentina Antero":6, "Luciana Toledo":3, "Martina Gomez":2, "Camila Dib":2},
        "2026-09-27":{"Renata Giachello":5, "Valentina Antero":4, "Uma Estanga":3, "Martina Gomez":2, "Isabella Greco":2, "Luciana Toledo":2},
        "2026-10-04":{"Renata Giachello":7, "Valentina Antero":4, "Isabella Greco":3, "Luciana Toledo":3, "Martina Gomez":1, "Maria Rotta":1, "Uma Estanga":1},
        "2026-10-11":{"Renata Giachello":11, "Luciana Toledo":7, "Antonella D'Urzo":3, "Uma Estanga":3, "Martina Gomez":2},
        "2026-10-25":{"Renata Giachello":8, "Luciana Toledo":7, "Valentina Antero":4, "Martina Gomez":2, "Uma Estanga":2},
        "2026-11-01":{"Martina Gomez":6, "Renata Giachello":4, "Luciana Toledo":4, "Uma Estanga":3, "Valentina Antero":2, "Isabella Greco":1, "Maria Rotta":1},
        "2026-11-08":{"Renata Giachello":8, "Luciana Toledo":7, "Uma Estanga":6, "Martina Gomez":4, "Valentina Antero":2, "Camila Dib":1, "Isabella Greco":1, "Luciana Chiesa Hornung":1},
        "2026-11-15":{"Isabella Greco":5, "Martina Gomez":5, "Uma Estanga":5, "Luciana Toledo":5, "Valentina Antero":3, "Antonella D'Urzo":1, "Renata Giachello":1, "Camila Dib":1},
        "2026-11-22":{"Luciana Toledo":10, "Renata Giachello":6, "Valentina Antero":6, "Martina Gomez":5, "Uma Estanga":2, "Antonella D'Urzo":1, "Isabella Greco":1, "Ema Rosello":1}
      }, partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto",g:"17-34"},{f:"2026-08-16",c:"L",r:"Independiente",g:"20-29"},
      {f:"2026-08-23",c:"V",r:"Colegio Ward",g:"24-28"},{f:"2026-08-30",c:"L",r:"Boca Juniors",g:"21-17"},{f:"2026-09-06",c:"V",r:"Banfield",g:"19-28"},
      {f:"2026-09-13",c:"L",r:"Villa Modelo",g:"21-25"},{f:"2026-09-20",c:"V",r:"Vélez Sarsfield",g:"31-40"},
      {f:"2026-09-27",c:"L",r:"Cedem Caseros",g:"18-25"},{f:"2026-10-04",c:"V",r:"Hurlingham",g:"20-24"},{f:"2026-10-11",c:"L",r:"La Patriada",g:"26-20"},
      {f:"2026-10-25",c:"V",r:"Muñiz",g:"23-28"},{f:"2026-11-01",c:"L",r:"Polvorines",g:"21-35"},{f:"2026-11-08",c:"V",r:"C.I.D. Moreno",h:"13:30",g:"30-28"},
      {f:"2026-11-15",c:"V",r:"Sagrado Corazón",g:"26-29"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo",g:"32-30"}
    ], tabla:[
      [1,"Círculo de Villa Devoto",43,15,14,0,1,485,317],
      [2,"Polvorines",43,15,14,0,1,500,393],
      [3,"Cedem Caseros",37,15,10,2,3,431,379],
      [4,"Sagrado Corazón",36,15,10,1,4,474,426],
      [5,"Hurlingham",33,15,9,0,6,376,330],
      [6,"Independiente",32,15,8,1,6,433,393],
      [7,"La Patriada",29,15,7,0,8,359,360],
      [8,"Vélez Sarsfield",29,15,7,0,8,392,399],
      [9,"C.I.D. Moreno",28,15,6,1,8,379,399],
      [10,"Colegio Ward",27,15,6,0,9,420,416],
      [11,"Banfield",27,15,6,0,9,372,381],
      [12,"Villa Modelo",27,15,6,0,9,386,423],
      [13,"Boca Juniors",26,15,5,1,9,311,377],
      [14,"Ateneo Don Bosco",23,15,4,0,11,349,420],
      [15,"Estrella de Boedo",21,15,3,0,12,377,493],
      [16,"Muñiz",19,15,2,0,13,283,421]
    ] },
    { id:"juniors", nombre:"Juniors", division:"Junior · División C", dia:"Domingos", hora:"16:00",
      jugadoras:[
      "Jazmin Alarcon", "Mia Badaracco", "Katia Cuomo", "Julia Damario", "Camila Gomez", "Patricia Marsicovetere",
      "Thayssa Montaly", "Milagros Mosqueda", "Catalina Ravazzano", "Emilia Zarantonello",
      "Julieta Antero", "Sofia Marsicovetere Palmieri", "Valentina Antero", "Luciana Toledo Rodriguez", "Martina Gomez", "Renata Giachello",
      "Angela Farias"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Julieta Antero":1, "Angela Farias":1, "Sofia Marsicovetere Palmieri":3, "Jazmin Alarcon":4, "Valentina Antero":5, "Katia Cuomo":6, "Mia Badaracco":8, "Emilia Zarantonello":9, "Thayssa Montaly":10, "Martina Gomez":11, "Camila Gomez":16, "Renata Giachello":17, "Luciana Toledo Rodriguez":18, "Milagros Mosqueda":22, "Julia Damario":25, "Catalina Ravazzano":33},
      goles:{"Julieta Antero":2, "Sofia Marsicovetere Palmieri":24, "Jazmin Alarcon":45, "Valentina Antero":12, "Katia Cuomo":93, "Mia Badaracco":43, "Emilia Zarantonello":64, "Thayssa Montaly":46, "Martina Gomez":4, "Renata Giachello":16, "Luciana Toledo Rodriguez":7, "Milagros Mosqueda":21, "Julia Damario":21, "Catalina Ravazzano":33},
      golesFecha:{
        "2026-08-09":{"Emilia Zarantonello":5, "Katia Cuomo":4, "Mia Badaracco":4, "Thayssa Montaly":3, "Catalina Ravazzano":3, "Sofia Marsicovetere Palmieri":2, "Valentina Antero":2},
        "2026-08-16":{"Katia Cuomo":13, "Jazmin Alarcon":5, "Julia Damario":4, "Catalina Ravazzano":4, "Mia Badaracco":3, "Sofia Marsicovetere Palmieri":2, "Emilia Zarantonello":2, "Milagros Mosqueda":2, "Thayssa Montaly":1},
        "2026-08-23":{"Emilia Zarantonello":9, "Katia Cuomo":7, "Catalina Ravazzano":4, "Sofia Marsicovetere Palmieri":3, "Jazmin Alarcon":3, "Thayssa Montaly":3, "Renata Giachello":2, "Valentina Antero":1, "Mia Badaracco":1, "Martina Gomez":1, "Julia Damario":1},
        "2026-08-30":{"Emilia Zarantonello":14, "Thayssa Montaly":4, "Sofia Marsicovetere Palmieri":3, "Katia Cuomo":2, "Julia Damario":2, "Catalina Ravazzano":2, "Jazmin Alarcon":1, "Mia Badaracco":1, "Renata Giachello":1},
        "2026-09-06":{"Emilia Zarantonello":7, "Katia Cuomo":6, "Jazmin Alarcon":5, "Mia Badaracco":4, "Martina Gomez":2, "Sofia Marsicovetere Palmieri":1, "Valentina Antero":1, "Thayssa Montaly":1, "Milagros Mosqueda":1, "Julia Damario":1},
        "2026-09-13":{"Jazmin Alarcon":7, "Valentina Antero":4, "Emilia Zarantonello":4, "Catalina Ravazzano":4, "Mia Badaracco":2, "Renata Giachello":2, "Katia Cuomo":1, "Thayssa Montaly":1, "Milagros Mosqueda":1},
        "2026-09-20":{"Katia Cuomo":7, "Emilia Zarantonello":7, "Thayssa Montaly":3, "Luciana Toledo Rodriguez":3, "Valentina Antero":2, "Mia Badaracco":2, "Milagros Mosqueda":1, "Julia Damario":1},
        "2026-09-27":{"Katia Cuomo":8, "Emilia Zarantonello":5, "Jazmin Alarcon":4, "Catalina Ravazzano":4, "Mia Badaracco":3, "Thayssa Montaly":2, "Milagros Mosqueda":2, "Julia Damario":2},
        "2026-10-04":{"Emilia Zarantonello":6, "Katia Cuomo":5, "Mia Badaracco":3, "Milagros Mosqueda":3, "Jazmin Alarcon":2, "Thayssa Montaly":2, "Julia Damario":1, "Catalina Ravazzano":1},
        "2026-10-11":{"Katia Cuomo":6, "Mia Badaracco":5, "Emilia Zarantonello":5, "Sofia Marsicovetere Palmieri":4, "Catalina Ravazzano":3, "Jazmin Alarcon":2, "Thayssa Montaly":2, "Julia Damario":2, "Renata Giachello":1, "Milagros Mosqueda":1},
        "2026-10-25":{"Thayssa Montaly":10, "Katia Cuomo":6, "Jazmin Alarcon":5, "Mia Badaracco":5, "Catalina Ravazzano":4, "Luciana Toledo Rodriguez":2, "Julieta Antero":1, "Martina Gomez":1, "Renata Giachello":1},
        "2026-11-01":{"Katia Cuomo":7, "Milagros Mosqueda":7, "Sofia Marsicovetere Palmieri":6, "Renata Giachello":3, "Mia Badaracco":2, "Luciana Toledo Rodriguez":2, "Julieta Antero":1, "Jazmin Alarcon":1, "Valentina Antero":1, "Thayssa Montaly":1, "Julia Damario":1, "Catalina Ravazzano":1},
        "2026-11-08":{"Katia Cuomo":10, "Thayssa Montaly":5, "Jazmin Alarcon":4, "Renata Giachello":2, "Sofia Marsicovetere Palmieri":1, "Mia Badaracco":1, "Milagros Mosqueda":1, "Julia Damario":1, "Catalina Ravazzano":1},
        "2026-11-15":{"Jazmin Alarcon":5, "Mia Badaracco":5, "Julia Damario":3, "Katia Cuomo":2, "Renata Giachello":2, "Sofia Marsicovetere Palmieri":1, "Valentina Antero":1, "Thayssa Montaly":1, "Catalina Ravazzano":1},
        "2026-11-22":{"Katia Cuomo":9, "Thayssa Montaly":7, "Mia Badaracco":2, "Renata Giachello":2, "Milagros Mosqueda":2, "Julia Damario":2, "Sofia Marsicovetere Palmieri":1, "Jazmin Alarcon":1, "Catalina Ravazzano":1}
      }, partidos:[
      {f:"2026-08-09",c:"V",r:"Círculo de Villa Devoto",g:"23-34"},{f:"2026-08-16",c:"L",r:"Independiente",g:"36-31"},
      {f:"2026-08-23",c:"V",r:"Colegio Ward",g:"35-32"},{f:"2026-08-30",c:"L",r:"Boca Juniors",g:"30-31"},{f:"2026-09-06",c:"V",r:"Banfield",g:"29-16"},
      {f:"2026-09-13",c:"L",r:"Villa Modelo",g:"26-36"},{f:"2026-09-20",c:"V",r:"Vélez Sarsfield",g:"26-26"},
      {f:"2026-09-27",c:"L",r:"Cedem Caseros",g:"30-27"},{f:"2026-10-04",c:"V",r:"Hurlingham",g:"23-17"},{f:"2026-10-11",c:"L",r:"La Patriada",g:"31-28"},
      {f:"2026-10-25",c:"V",r:"Muñiz",g:"35-26"},{f:"2026-11-01",c:"L",r:"Polvorines",g:"33-16"},{f:"2026-11-08",c:"V",r:"C.I.D. Moreno",h:"15:00",g:"26-35"},
      {f:"2026-11-15",c:"V",r:"Sagrado Corazón",g:"21-34"},{f:"2026-11-22",c:"L",r:"Estrella de Boedo",g:"27-36"}
    ], tabla:[
      [1,"Círculo de Villa Devoto",45,15,15,0,0,458,320],
      [2,"Estrella de Boedo",41,15,13,0,2,524,377],
      [3,"C.I.D. Moreno",38,15,11,1,3,486,358],
      [4,"Boca Juniors",36,15,10,1,4,451,359],
      [5,"Villa Modelo",35,15,10,0,5,445,386],
      [6,"Vélez Sarsfield",34,15,9,1,5,391,347],
      [7,"Sagrado Corazón",33,15,9,0,6,440,365],
      [8,"Ateneo Don Bosco",32,15,8,1,6,431,425],
      [9,"Cedem Caseros",31,15,8,0,7,399,348],
      [10,"Colegio Ward",28,15,6,1,8,408,412],
      [11,"Muñiz",27,15,6,0,9,330,424],
      [12,"Polvorines",26,15,5,1,9,366,431],
      [13,"Independiente",21,15,3,0,12,332,453],
      [14,"La Patriada",19,15,2,0,13,366,489],
      [15,"Banfield",17,15,1,0,14,267,480],
      [16,"Hurlingham",17,15,1,0,14,313,433]
    ] },
    { id:"masculino", nombre:"Cuarta caballeros", division:"Mayores · 4º División", dia:"Domingos", hora:"18:00", sponsor:"Ladran Sancho", jugadoras:[
      "Lionel Benitez", "Patricio Britez", "Maximiliano Burakoski", "Valentin Carriego", "Martin Casco",
      "Guillermo Corbelli", "Agustin Fernandez", "Fabian Franco", "Gabriel Franco", "Enzo Golnner",
      "Maximiliano Gomez", "Lucas Guillermon", "Agustin Iacuzzi", "Leonel Legal", "Leandro Maggi",
      "Ivan Piscopo", "Julian Ponce", "Leandro Salvetti", "Marcelo Sanchez", "Matias Solis", "Matias Vallejos",
      "Martin Vega", "Mariano Magnani",
      "Facundo Fernandez"   // según las planillas de FeMeBal
    ],
      // Dorsales y goles del Clausura según las planillas de FeMeBal (femebal-dorsales.js).
      dorsales:{"Agustin Fernandez":1, "Guillermo Corbelli":10, "Leonel Legal":11, "Marcelo Sanchez":12, "Enzo Golnner":14, "Patricio Britez":14, "Maximiliano Gomez":16, "Gabriel Franco":17, "Julian Ponce":18, "Lionel Benitez":19, "Martin Casco":20, "Valentin Carriego":21, "Martin Vega":22, "Mariano Magnani":22, "Ivan Piscopo":23, "Lucas Guillermon":40, "Facundo Fernandez":41, "Fabian Franco":42, "Maximiliano Burakoski":43},
      goles:{"Guillermo Corbelli":4, "Enzo Golnner":69, "Patricio Britez":60, "Gabriel Franco":11, "Julian Ponce":8, "Lionel Benitez":1, "Martin Casco":34, "Valentin Carriego":7, "Martin Vega":15, "Mariano Magnani":1, "Ivan Piscopo":5, "Lucas Guillermon":4, "Facundo Fernandez":18, "Fabian Franco":44, "Maximiliano Burakoski":28},
      golesFecha:{
        "2026-08-09":{"Enzo Golnner":4, "Fabian Franco":4, "Maximiliano Burakoski":3, "Martin Casco":1, "Valentin Carriego":1},
        "2026-08-16":{"Enzo Golnner":11, "Martin Casco":3, "Fabian Franco":2, "Maximiliano Burakoski":2},
        "2026-08-23":{"Fabian Franco":7, "Enzo Golnner":6, "Julian Ponce":2, "Martin Casco":2, "Maximiliano Burakoski":2, "Facundo Fernandez":1, "Lucas Guillermon":1},
        "2026-08-30":{"Enzo Golnner":7, "Martin Casco":3, "Fabian Franco":3, "Gabriel Franco":2, "Facundo Fernandez":2, "Julian Ponce":1, "Maximiliano Burakoski":1},
        "2026-09-06":{"Enzo Golnner":14, "Martin Casco":5, "Fabian Franco":4, "Facundo Fernandez":3, "Lucas Guillermon":1, "Maximiliano Burakoski":1},
        "2026-09-13":{"Enzo Golnner":10, "Fabian Franco":4, "Martin Vega":3, "Julian Ponce":2, "Martin Casco":2, "Maximiliano Burakoski":2, "Guillermo Corbelli":1, "Valentin Carriego":1, "Lucas Guillermon":1, "Facundo Fernandez":1},
        "2026-10-04":{"Patricio Britez":10, "Enzo Golnner":8, "Fabian Franco":3, "Maximiliano Burakoski":3, "Gabriel Franco":2, "Martin Casco":2, "Valentin Carriego":1},
        "2026-10-12":{"Patricio Britez":6, "Enzo Golnner":5, "Martin Vega":3, "Martin Casco":3, "Fabian Franco":3, "Maximiliano Burakoski":1},
        "2026-10-25":{"Patricio Britez":8, "Enzo Golnner":4, "Ivan Piscopo":4, "Facundo Fernandez":3, "Martin Vega":1, "Martin Casco":1, "Lucas Guillermon":1, "Fabian Franco":1, "Maximiliano Burakoski":1},
        "2026-11-01":{"Maximiliano Burakoski":6, "Patricio Britez":5, "Martin Vega":5, "Fabian Franco":5, "Julian Ponce":3, "Martin Casco":2, "Facundo Fernandez":2, "Ivan Piscopo":1},
        "2026-11-08":{"Patricio Britez":10, "Facundo Fernandez":5, "Fabian Franco":5, "Maximiliano Burakoski":5, "Martin Casco":3, "Gabriel Franco":2, "Valentin Carriego":2, "Martin Vega":2, "Guillermo Corbelli":1, "Lionel Benitez":1, "Mariano Magnani":1},
        "2026-11-15":{"Patricio Britez":15, "Gabriel Franco":3, "Martin Casco":3, "Fabian Franco":2, "Martin Vega":1, "Facundo Fernandez":1},
        "2026-11-22":{"Patricio Britez":6, "Martin Casco":4, "Guillermo Corbelli":2, "Gabriel Franco":2, "Valentin Carriego":2, "Maximiliano Burakoski":1, "Fabian Franco":1}
      }, partidos:[
      {f:"2026-08-09",c:"V",r:"Almirante Brown",g:"13-28"},{f:"2026-08-16",c:"L",r:"Dep. Laferrere",g:"18-19"},
      {f:"2026-08-23",c:"V",r:"Federal Juniors",g:"21-23"},{f:"2026-08-30",c:"L",r:"General Las Heras",g:"19-25"},
      {f:"2026-09-06",c:"V",r:"Dorrego",h:"20:15",g:"28-27"},{f:"2026-09-13",c:"L",r:"Ferrocarril Mitre",g:"27-37"},
      {f:"2026-09-20",c:"libre"},{f:"2026-09-27",c:"libre"},{f:"2026-10-04",c:"V",r:"Defensores de Glew",h:"19:45",g:"29-38"},
      {f:"2026-10-12",c:"L",r:"Talleres",h:"19:45",g:"21-24",sede:"la Casa del Handball"},{f:"2026-10-25",c:"V",r:"Ducilo",h:"19:45",g:"24-24"},
      {f:"2026-11-01",c:"L",r:"San Telmo",h:"19:45",g:"29-22"},{f:"2026-11-08",c:"V",r:"El Portugués",g:"37-29"},
      {f:"2026-11-15",c:"V",r:"Círculo General Belgrano",h:"19:45",g:"25-22"},{f:"2026-11-22",c:"L",r:"Escobar",h:"19:45",g:"18-27"}
    ], tabla:[
      [1,"Almirante Brown",43,15,13,2,0,446,318],
      [2,"Defensores de Glew",40,15,12,1,2,428,325],
      [3,"General Las Heras",39,15,12,0,3,433,382],
      [4,"Escobar",38,15,11,1,3,365,306],
      [5,"Ferrocarril Mitre",37,15,11,0,4,404,360],
      [6,"Federal Juniors",33,15,9,0,6,326,334],
      [7,"Talleres",31,15,8,0,7,328,335],
      [8,"El Portugués",30,15,7,1,7,380,414],
      [9,"Ducilo",30,15,7,1,7,327,344],
      [10,"Dep. Laferrere",29,15,7,0,8,321,347],
      [11,"Ateneo Don Bosco",28,15,6,1,8,313,345],
      [12,"Dorrego",24,15,4,1,10,289,351],
      [13,"San Telmo",23,15,4,0,11,308,374],
      [14,"Círculo General Belgrano",20,15,4,0,10,282,359]
    ]},
    // Maxihandball: fixture y tabla de la Liga Maxi Handball (timbo.futbol), con maxi-actualizar.js.
    { id:"maxi", nombre:"Maxihandball", division:"Liga Maxi Handball · Clausura", dia:"Sábados", hora:"11:00", jugadoras:[
      "Camila Lalin", "Nahir Alvarez", "Maru Pereiras", "Tiziana Sanfelice", "Magali Prisco",
      "Giselle Loffler", "Camila Seguin", "Ariadna Aristizabal", "Martina Quintana", "Marcela Rodríguez",
      "Agustina Michl", "Florencia Rossaro", "Paula Subiza", "Agustina Bajko", "Valentina Bajko",
      "Mora Otamendi", "Mariana Benítez", "Julieta Biazzo", "Julieta Milanesi", "Martina Panetta",
      "Jimena Berutti", "Julieta Zárate"
    ],
      // Goles del Clausura según la tabla de goleadoras de la liga (maxi-actualizar.js).
      goles:{"Magali Prisco":38, "Maru Pereiras":27, "Julieta Milanesi":24, "Marcela Rodríguez":23, "Ariadna Aristizabal":12, "Agustina Bajko":10, "Agustina Michl":9, "Florencia Rossaro":9, "Paula Subiza":7, "Jimena Berutti":6, "María Varela":5, "Camila Seguin":3, "Julieta Biazzo":2, "Sofía Dekker":1, "Camila Lalin":1, "Giselle Loffler":1, "Martina Panetta":1, "Martina Quintana":1, "Julieta Zárate":1},
      // Dorsales según la lista del club (septiembre 2026).
      dorsales:{"Camila Lalin":3, "Nahir Alvarez":4, "Maru Pereiras":5, "Tiziana Sanfelice":6, "Magali Prisco":7, "Giselle Loffler":8, "Camila Seguin":9, "Julieta Zárate":10, "Ariadna Aristizabal":11, "Martina Quintana":12, "Marcela Rodríguez":13, "Agustina Michl":14, "Florencia Rossaro":18, "Paula Subiza":19, "Agustina Bajko":20, "Valentina Bajko":21, "Mora Otamendi":22, "Mariana Benítez":24, "Julieta Biazzo":25, "Julieta Milanesi":27, "Martina Panetta":31, "Jimena Berutti":47}, partidos:[
      {f:"2026-08-29",c:"L",r:"Manuel Belgrano",n:1,h:"09:15",g:"12-20"},{f:"2026-09-05",c:"V",r:"Instituto Manuel Belgrano",n:2,sede:"Polideportivo N. Kirchner (Ezeiza)",g:"18-19"},
      {f:"2026-09-12",c:"V",r:"Team Ezeiza",n:3,h:"11:30",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"15-14"},
      {f:"2026-09-26",c:"V",r:"Las 2P",n:4,h:"10:00",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"15-18"},{f:"2026-10-03",c:"V",r:"Panteras Handball",n:5,h:"14:30",sede:"Instituto Manuel Belgrano Quilmes",g:"14-16"},
      {f:"2026-10-10",c:"V",r:"Golondrinas",n:6,h:"13:00",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"26-11"},
      {f:"2026-10-17",c:"V",r:"Club Social",n:7,h:"16:00",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"16-19"},
      {f:"2026-11-07",c:"L",r:"47 Handball Club",n:9,h:"13:15",g:"15-13"},{f:"2026-11-09",c:"V",r:"Villa Vatteone",n:8,h:"15:00",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"14-19"},
      {f:"2026-11-14",c:"V",r:"La Patriada",n:10,h:"13:00",sede:"Polideportivo N. Kirchner (Ezeiza)",g:"26-14"},
      {f:"2026-11-28",c:"V",r:"CAQ Handball",n:11,sede:"Polideportivo N. Kirchner (Ezeiza)",g:"10-20"}
    ], tabla:[
      [1,"Manuel Belgrano",31,11,9,2,0,230,120],
      [2,"Villa Vatteone",31,11,9,2,0,213,155],
      [3,"Panteras Handball",28,11,8,1,2,206,150],
      [4,"Instituto Manuel Belgrano",24,11,6,1,4,150,142],
      [5,"47 Handball Club",23,11,6,0,5,221,200],
      [6,"Las 2P",22,11,5,1,5,214,188],
      [7,"Team Ezeiza",21,11,5,0,6,178,186],
      [8,"Club Social",21,11,5,0,6,162,207],
      [9,"CAQ Handball",20,11,4,1,6,159,148],
      [10,"Ateneo Don Bosco",19,11,4,0,7,181,183],
      [11,"La Patriada",13,11,1,0,10,129,218],
      [12,"Golondrinas",11,11,0,0,11,112,258]
    ] }
  ],

  // La votación de la figura usa `jugadoras` de cada plantel y el último partido jugado.
  // El prode no tiene sponsor fijo: cada partido lo presenta una marca distinta del
  // muro, elegida de forma pareja y estable (todos ven la misma para ese partido).

  // ============ NOVEDADES ============
  // Lo que pasa en el club: entrenamientos temáticos, avisos, el resumen del mes. La más
  // nueva va primero (se ordenan por fecha sola). Cada noticia tiene su propio link para
  // compartir: adbhandball.com/#n/<slug>.
  //   slug     · lo que va en el link, en minúsculas y con guiones
  //   etiqueta · una palabra para ubicarla (Club, Formativas, Rifa, Newsletter...)
  //   firma    · quién cubrió la nota, si la firma alguien (sale abajo del copete)
  //   foto     · la que se ve en la tarjeta (1600 px de ancho, menos de 300 KB, como la galería)
  //   cuerpo   · los bloques de la nota, en orden. Cada uno es uno de estos:
  //     { t:"texto",     v:"un párrafo" }
  //     { t:"destacado", v:"una frase que va resaltada" }
  //     { t:"cita",      v:"lo que dijo", quien:"quién lo dijo" }
  //     { t:"foto",      v:"fotos/noticias/archivo.jpg", alt:"qué se ve", pie:"opcional" }
  //     { t:"video",     v:"https://www.youtube.com/watch?v=...", alt:"de qué es el video" }
  //     { t:"link",      v:"https://...", texto:"Ver en Instagram" }
  noticias: [
    {
      slug: "torneo-interno-souto-cueto",
      fecha: "2026-12-03",
      etiqueta: "Formativas",
      titulo: "Julián Souto Cueto entrenó con las formativas del Bosco",
      copete: "Arrancó el torneo interno de Minis a Menores y la primera jornada fue para jugar con la familia. El jueves se sumó un invitado: un jugador de selección, familiar de una de nuestras jugadoras.",
      foto: "fotos/noticias/2026-12-torneo-interno-01.jpg",
      alt: "Las categorías formativas del club y sus familias, todos juntos en la cancha de Don Bosco 116, con las pecheras de colores del entrenamiento",
      pie: "Jugadoras, hermanos, madres, padres y abuelos, en la foto del final de la jornada.",
      cuerpo: [
        { t: "texto", v: "Fue una tarde de puro juego. Jugadoras y familiares compartieron la 40x20, que era justamente la consigna de la primera jornada: jugar en familia." },
        { t: "texto", v: "El torneo interno junta a todas las categorías de Minis a Menores y recién arranca." },
        { t: "texto", v: "La particularidad de este jueves fue el invitado. Julián Souto Cueto, que hoy juega en Ballester y tiene pasado europeo, es familiar de una de nuestras jugadoras y se sumó al entrenamiento." },
        { t: "texto", v: "No todos los días pasa por Don Bosco 116 un jugador de selección, así que aprovechamos para hacerle dos preguntas." },
        { t: "texto", v: "—¿Qué te pareció la jornada?" },
        { t: "cita", quien: "Julián Souto Cueto", v: "La jornada, muy linda. Siempre está bueno que la familia venga a acompañar a los chicos. Creo que es fundamental: sin el apoyo de la familia, en categorías como minis o infantiles, es imposible. El entrenamiento salió espectacular y quedé muy contento con todo lo que se vivió hoy acá." },
        { t: "texto", v: "—¿Qué tan importante es que los chicos se metan en el handball desde chiquitos?" },
        { t: "cita", quien: "Julián Souto Cueto", v: "Que los nenes arranquen a practicar desde las categorías de base es importantísimo. Hay cosas que se enseñan ahí que, si uno no las aprende en ese momento, después de más grande son más difíciles de incorporar: los gestos de tiro, el pase, la recepción. Cosas fundamentales que con los años se les notan a los chicos que pudieron arrancar desde chiquitos. Obvio que después hay excepciones, chicos que arrancan en cadetes y terminan jugando en selección y se destacan. Pero me saco el sombrero por el trabajo que hacen acá en el Don Bosco con todas las categorías infantiles." },
        { t: "foto", v: "fotos/noticias/2026-12-torneo-interno-02.jpg", alt: "Una de las categorías formativas posando frente al arco, con las camisetas rosa y azul del club", pie: "Una de las categorías de la tira formativa, en la foto de después del entrenamiento." },
        { t: "texto", v: "Felicitaciones a los profes, que vienen haciendo un trabajo increíble con las inferiores. Y gracias a cada familiar que se acercó y disfrutó con nosotros." }
      ]
    },
    {
      slug: "fiesta-fin-de-ano-2026",
      fecha: "2026-11-25",
      etiqueta: "El club",
      titulo: "La fiesta del Bosco es el viernes 18/12",
      copete: "Despedimos el 2026 juntos, en el patio del club, a las 19. Premiaciones para todas las categorías, sorteos y el sorteo de la Rifa 2026. Están invitados los jugadores y las familias.",
      foto: "fotos/noticias/2026-12-fiesta-fin-de-ano-01.jpg",
      alt: "Una jugadora de Juniors festejando un gol con los puños cerrados, y familias del club mirando el partido sentadas contra la pared",
      cuerpo: [
        { t: "texto", v: "Tenemos día y horario para festejar juntos este año." },
        { t: "texto", v: "Vamos a tener:" },
        { t: "lista", v: [
          "Premiaciones para todas las categorías.",
          "Sorteos de indumentaria, merch y mucho más.",
          "Sorteo de la Rifa de Fin de Año 2026 (y qué premios que se vienen...).",
          "Regalitos para jugadores.",
          "Y mucho más."
        ]},
        { t: "texto", v: "Están invitados todos los jugadores y familias del club, para pasar juntos la última tarde en el club." },
        { t: "texto", v: "Podés traerte el mate, el tereré, la merienda o los snacks y te sentás con ese amigo que te hiciste durante el año." },
        { t: "destacado", v: "Porque sí, acá somos una familia gigante." },
        { t: "texto", v: "Agendate la fecha: viernes 18 de diciembre, 19 hs, en el patio del club. Don Bosco 116, Bernal." },
        { t: "texto", v: "No te la pierdas. Yo sé lo que te digo." }
      ]
    },
    {
      slug: "cierre-clausura-2026",
      fecha: "2026-11-23",
      etiqueta: "Clausura 2026",
      titulo: "Cómo terminó cada plantel el Clausura",
      copete: "Quince fechas, nueve planteles y un ascenso. La Primera cerró tercera, Infantiles y Menores cuartas, y al Maxi le queda un partido.",
      foto: "fotos/noticias/2026-11-cierre-clausura-01.jpg",
      alt: "Un plantel del Bosco en ronda, abrazadas antes de salir a la cancha",
      cuerpo: [
        { t: "texto", v: "Se terminó el Clausura. Quince fechas para cada plantel de FeMeBal, de agosto a noviembre, y la última se jugó entera en Don Bosco 116 y en Sagrado Corazón." },
        { t: "texto", v: "La Primera damas cerró tercera con 37 puntos: diez ganados, dos empatados y tres perdidos. Y arriba de eso, el ascenso a Liga Plata, que se consumó el viernes 13 en la Casa del Handball contra Secla. Micaela Ramírez fue la goleadora del plantel con 58." },
        { t: "texto", v: "La Tercera damas quedó novena con 31 puntos. Terminó con un 32 a 22 a Cedem Caseros, el partido en el que Paula Glisciak le dio alcance a Ariana Acosta en la tabla de goleadoras: 57 contra 56, definido en la última fecha." },
        { t: "destacado", v: "Quince fechas, nueve planteles y un ascenso." },
        { t: "texto", v: "En las inferiores, Infantiles y Menores fueron las de mejor campaña: cuartas las dos, con 38 y 37 puntos y once partidos ganados cada una. Juniors terminó octava con 32. Juveniles quedó decimocuarta y Cadetas última, aunque las dos cerraron la temporada peleando: las Juves ganaron 32 a 30 la última y Cadetas había ganado dos fechas antes." },
        { t: "texto", v: "La Cuarta caballeros fue undécima con 28 puntos en un torneo de catorce equipos, y en octubre jugó por primera vez en la Casa del Handball: perdió 24 a 21 con Talleres, pero fue el estreno del plantel masculino en ese estadio. Enzo Golnner cerró como goleador con 69." },
        { t: "texto", v: "En Juveniles la goleadora fue Renata Giachello con 96 y en Juniors Katia Cuomo con 93." },
        { t: "texto", v: "Al Maxihandball le queda un partido: el sábado 28 contra CAQ Handball, de visitante. Va décimo con 15 puntos y viene de ganarle 26 a 14 a La Patriada, su mejor partido del año. Magali Prisco es la goleadora con 33." },
        { t: "texto", v: "Gracias a cada familia que llenó la tribuna de Don Bosco 116 y a las que viajaron. Nos vemos en 2027." }
      ]
    },
    {
      slug: "ascenso-liga-plata",
      fecha: "2026-11-16",
      etiqueta: "Primera damas",
      titulo: "Triunfo agónico y ascenso a Liga Plata",
      copete: "21 a 20 contra Secla en la Casa del Handball, dado vuelta en los últimos minutos. Con ese resultado la Primera damas se subió a Liga Plata.",
      foto: "fotos/noticias/2026-11-ascenso-liga-plata-01.webp",
      alt: "El plantel de Primera damas festejando en la cancha de la Casa del Handball, con el marcador en 21 a 20 y la tribuna llena atrás",
      cuerpo: [
        { t: "texto", v: "La noche del viernes la Primera se jugaba un partido clave por el ascenso frente a Secla en la Casa del Handball. El resultado fue 21 a 20 para las nuestras, que con ese resultado consumaron el ascenso a Liga Plata." },
        { t: "marcador", v: "21-20", rival: "Secla", donde: "Casa del Handball · viernes 13/11 · fecha 14", remate: "Ascenso a Liga Plata", festejo: true },
        { t: "texto", v: "En un partido donde se trabajó muy duro en defensa y costó el gol, las dirigidas por Gull supieron dar una muestra de carácter y remontar el resultado para conseguir la victoria en los últimos minutos." },
        { t: "destacado", v: "Se jugaba el ascenso, en la Casa del Handball y con la tribuna llena." },
        { t: "texto", v: "Hablamos con Mora Lionti, una de las capitanas de este equipo, y declaró lo siguiente:" },
        { t: "cita", quien: "Mora Lionti", v: "Creo que se vivió con muchos nervios, sabíamos que era un partido que teníamos que ganar y fue un rejunte de cosas como el jugarnos el ascenso a Liga Plata, jugar en la Casa del Handball, que no habíamos tenido buenas experiencias lo que nos hizo sentir la presión. Creo que además de los nervios, nunca negociamos el ir para adelante, defendimos cada pelota como si fuese la última, por eso pudimos remontarlo y sacarlo adelante los últimos minutos. Si bien nosotras no sabíamos que ascendíamos con este partido, sabíamos que teníamos que ganarlo porque no podíamos darle vida a los otros equipos. Enterarnos al final del partido del ascenso fue un plus." },
        { t: "texto", v: "Los goles fueron de Noelia Alcalá (6), Micaela Ramírez (4), Thayssa Montaly (3), Mora Lionti, Millaray Cocha y Valeria Trelles (2 cada una), y Jazmín Alarcón y Justine Vargas." },
        { t: "texto", v: "Las chicas lo dieron todo dentro de la cancha, pero no podemos dejar pasar que desde la tribuna se alentó los 60 minutos. Increíble la cantidad de gente que fue a alentar. Gracias a cada uno que estuvo ahí y bancó hasta el final." },
        { t: "texto", v: "En la tabla la Primera quedó tercera con 34 puntos y le queda una fecha: el sábado 21 a las 19:45 en Don Bosco 116 contra Muñiz." }
      ]
    },
    {
      slug: "cuarta-debut-casa-del-handball",
      fecha: "2026-10-15",
      etiqueta: "Cuarta caballeros",
      titulo: "Debut de la Cuarta en la Casa del Handball",
      copete: "24 a 21 para Talleres en la fecha 10. El resultado no acompañó, pero el plantel masculino pisó por primera vez el estadio de FeMeBal y la tribuna se hizo sentir.",
      foto: "fotos/noticias/2026-10-cuarta-debut-01.jpg",
      alt: "El plantel de Cuarta caballeros posando en la cancha de la Casa del Handball, con la tribuna llena de familias atrás",
      cuerpo: [
        { t: "texto", v: "El lunes pasado se vivió un hecho histórico para nuestro club: la Cuarta caballeros visitó por primera vez la Casa del Handball." },
        { t: "texto", v: "Fue por la fecha 10 contra Talleres de Remedios de Escalada y el resultado fue 24 a 21 a favor del rival." },
        { t: "texto", v: "Fue un partido inestable, con buenos momentos de juego y otros no tanto, pero nuestros mayores nos regalaron unos últimos minutos electrizantes donde dejaron demostrado que no se rindieron hasta que el árbitro marcó el final del partido." },
        { t: "destacado", v: "No se rindieron hasta que el árbitro marcó el final." },
        { t: "texto", v: "Charlamos con Gabriel Franco, uno de nuestros jugadores, que declaró lo siguiente:" },
        { t: "cita", quien: "Gabriel Franco", v: "Fue un partido cargado de emociones, que por momentos nos jugaron en contra a la hora de la toma de decisiones tanto en ataque como en defensa. Nos hubiera gustado traernos los tres puntos, pero si algo podemos decir es que lo dejamos todo hasta el final. Gracias a todos los que estuvieron presentes alentando, se hicieron sentir y nos dejaron un recuerdo inolvidable." },
        { t: "texto", v: "Los goles fueron de Patricio Britez (6), Enzo Golnner (5), Martín Vega, Martín Casco y Fabián Franco (3 cada uno) y Maximiliano Burakoski. Golnner llegó a 65 en el torneo y sigue siendo el goleador del plantel." },
        { t: "texto", v: "La próxima es el 25 de octubre, de visitante contra Ducilo. Y en 2027 habrá revancha: a cada plantel le toca su fecha en ese estadio una vez por torneo." }
      ]
    },
    {
      slug: "cuarta-caballeros-casa-del-handball",
      fecha: "2026-10-06",
      etiqueta: "Cuarta caballeros",
      titulo: "El lunes la Cuarta juega en la Casa del Handball y los queremos a todos ahí",
      copete: "Lunes 12, 19:45, contra Talleres. Es la primera vez del plantel en el estadio de FeMeBal y la idea es llenar la tribuna.",
      foto: "fotos/noticias/2026-10-cuarta-casa-02.jpg",
      alt: "El plantel de Cuarta caballeros posando frente al arco antes de un partido",
      cuerpo: [
        { t: "texto", v: "El lunes 12, feriado, la Cuarta caballeros juega contra Talleres a las 19:45 en la Casa del Handball Argentino, el estadio de FeMeBal en el Parque Olímpico de la Juventud. Somos locales, pero se juega ahí." },
        { t: "texto", v: "Es la primera vez que el plantel masculino pisa ese estadio. En lo que va del año solo pasaron por ahí la Primera y la Tercera damas, así que para los muchachos es un estreno." },
        { t: "foto", v: "fotos/noticias/2026-10-cuarta-casa-01.jpg", alt: "Placa del club con un teléfono que marca 19:45, lunes 12 de octubre", pie: "Lunes 12/10, 19:45, Casa del Handball. Anotalo." },
        { t: "destacado", v: "Vamos a ser locales en una cancha prestada. Depende de nosotros que se note." },
        { t: "texto", v: "Por eso los esperamos a todos: familias, jugadoras de las otras categorías, amigos, los que vienen siempre a Don Bosco 116 y los que hace rato no se dan una vuelta. Un lunes feriado a la tarde no hay excusa, y la cancha queda a un rato de viaje." },
        { t: "texto", v: "Para ir: Av. Roca 4170, Parque Olímpico de la Juventud. Se entra con entrada general y se puede llevar el equipo de mate." },
        { t: "texto", v: "La Cuarta viene de perder 38 a 29 con Defensores de Glew después de dos fechas libres, así que el aliento va a hacer falta. Vamos Bosco." }
      ]
    },
    {
      slug: "resumen-fecha-9",
      fecha: "2026-10-05",
      etiqueta: "Fecha 9",
      titulo: "Resumen de la fecha 9",
      copete: "Dos triunfos el sábado con la Primera y la Tercera, y una tira de inferiores que se repartió los resultados en Hurlingham.",
      foto: "fotos/noticias/2026-10-fecha-9-01.jpg",
      alt: "El plantel del Bosco en ronda con el cuerpo técnico, antes de salir a la cancha",
      cuerpo: [
        { t: "texto", v: "La fecha arrancó el sábado con dos triunfos: Primera y Tercera damas. La Primera se enfrentó contra All Boys y ganó 31 a 26, mientras que la Tercera ganó 28 a 22 frente a Defensores de Moreno." },
        { t: "texto", v: "El domingo nuestra tira de inferiores visitó a Hurlingham y los resultados fueron los siguientes: Infantiles ganó 34 a 14, Menores perdió 21 a 23, Cadetas perdió 17 a 22, las Juves perdieron 20 a 24 y la tira cerró con las Juniors, que ganaron 23 a 17." },
        { t: "texto", v: "Después de dos semanas de fecha libre, Cuarta caballeros volvió a jugar. Visitó a Defensores de Glew y el resultado fue derrota, 38 a 29." },
        { t: "destacado", v: "Si bien no siempre se gana, siempre se aprende." },
        { t: "texto", v: "Como cada fecha, nuestros equipos dejaron todo. ¡Vamos Bosco!" },
        { t: "texto", v: "En la tabla, las dos de arriba siguen bien: la Primera es segunda con 22 puntos y la Tercera se metió en zona de Súper 8, octava con 20. Las Infantiles son segundas de su zona con 22 y las Menores cuartas con 20." }
      ]
    },
    {
      slug: "tercera-querandi",
      fecha: "2026-09-28",
      etiqueta: "Tercera damas",
      titulo: "Triunfo importante de la Tercera contra Querandí",
      copete: "34 a 25 de local, por la octava fecha. Le ganó a un rival directo y quedó a un punto del Súper 8.",
      foto: "fotos/noticias/2026-09-tercera-01.jpg",
      alt: "Paula Glisciak, con la 22 del Bosco, salta a rematar",
      cuerpo: [
        { t: "texto", v: "El sábado el Ateneo Don Bosco recibió a Querandí por la octava fecha del torneo Clausura. En esta ocasión el triunfo fue para el local, 34 a 25, en un partido que fue de menos a más, con momentos de mucho ida y vuelta pero que supieron sobreponerse frente al equipo rival." },
        { t: "texto", v: "Las dirigidas por Majo lograron un triunfo importante pensando en clasificarse al Súper 8." },
        { t: "destacado", v: "Le ganamos a un rival directo por el Súper 8." },
        { t: "texto", v: "Le preguntamos a una de nuestras jugadoras, Ari Acosta, su mirada sobre el partido y declaró:" },
        { t: "cita", quien: "Ari Acosta", v: "Creo que fue un partido que arrancó peleado y tanto cuerpo técnico como jugadoras supieron resolver el partido sobre la marcha, sacando una buena diferencia y demostrando que fuimos superiores." },
        { t: "texto", v: "Once jugadoras entraron en el marcador. Los goles fueron de Ariana Acosta (7), Paula Glisciak (5), Brenda Velozo, Julieta Mercado y Mia Badaracco (4 cada una), Zoe Rodríguez (3), Jazmín Alarcón y Paula Ayala (2), y uno cada una Ariana Cuervo Díaz, Julieta Di Bona y Camila Hermosid. Acosta llegó a 37 goles y es la goleadora del plantel en el torneo." },
        { t: "texto", v: "Con la victoria el Bosco quedó noveno con 17 puntos, a uno de Secla y del propio Querandí, que están octavo y séptimo con un partido menos. Los ocho primeros se meten en el Súper 8, así que el que se ganó el sábado era de los que valen doble." },
        { t: "texto", v: "El resto del fin de semana: el viernes la Primera cayó 28 a 24 con Sagrado Corazón en la Casa del Handball, y el domingo toda la tira de inferiores recibió a Cedem Caseros. Ganaron Infantiles 32 a 6, Menores 27 a 22 y Juniors 30 a 27; perdieron Cadetas 21 a 28 y Juveniles 18 a 25. Las Infantiles quedaron punteras de su zona." }
      ]
    },
    {
      slug: "primera-sagrado-corazon-casa-del-handball",
      fecha: "2026-09-26",
      etiqueta: "Primera damas",
      titulo: "Derrota de la Primera en la Casa del Handball",
      copete: "24 a 28 con Sagrado Corazón de Varela, por la octava fecha del Clausura. El Bosco sigue segundo y con el ascenso a tiro.",
      firma: "Gabriel Franco",
      foto: "fotos/noticias/2026-09-sagrado-01.jpg",
      alt: "Una jugadora del Bosco salta a rematar marcada por una defensora de Sagrado Corazón, en la cancha de la Casa del Handball",
      cuerpo: [
        { t: "texto", v: "El viernes se enfrentaron el Ateneo Don Bosco y Sagrado Corazón de Varela por la octava fecha del torneo Clausura, y la victoria en esta ocasión fue para el equipo varelense: 28 a 24." },
        { t: "texto", v: "Un partido áspero, de muchos goles y parejo de principio a fin. El resultado no fue el esperado, pero sin dudas que seguimos más vivas que nunca en la búsqueda del ascenso." },
        { t: "destacado", v: "Seguimos más vivas que nunca en la búsqueda del ascenso." },
        { t: "foto", v: "fotos/noticias/2026-09-sagrado-02.jpg", alt: "Una jugadora del Bosco remata en suspensión entre tres rivales de verde", pie: "Sesenta minutos parejos en el piso del Parque Olímpico." },
        { t: "texto", v: "Charlamos con Vale Trelles, una de nuestras jugadoras, y declaró:" },
        { t: "cita", quien: "Vale Trelles", v: "Fue un partido duro físicamente. Se notaron los nervios y eso hizo que tuviéramos imprecisiones durante todo el partido. Como siempre tenemos altibajos durante los 60 minutos, pero ellas supieron resolver mejor y el resultado se dio en los detalles. Esto no queda acá, tenemos muchos partidos por delante y si nosotras sabemos de algo, es de levantar cabeza y hacernos más fuertes. El objetivo sigue en pie y depende de nosotras únicamente, así que batallaremos hasta el último partido." },
        { t: "texto", v: "Mención especial para la hinchada del Bosco, que alentó los 60 minutos. Gracias a cada familia y a cada amigo que vino a bancar a las pibas." },
        { t: "texto", v: "Los goles fueron de Micaela Ramírez (7), la propia Trelles (4), Bárbara Ramírez (3), Noelia Alcalá, Emilia Zarantonello, Justine Vargas y Thayssa Montaly (2 cada una), Katia Cuomo y Julieta Giménez. Con la derrota, el Bosco queda segundo en el Clausura con 19 puntos, a tres de Polvorines." }
      ]
    },
    {
      slug: "rifa-2026",
      fecha: "2026-09-23",
      etiqueta: "Rifa 2026",
      titulo: "Arrancó la rifa del club: $700.000 al primer premio",
      copete: "Cuatro premios en plata, sorteo en diciembre y un talonario a nombre de cada jugadora y jugador. Pedile el tuyo a tu entrenador.",
      foto: "fotos/noticias/2026-09-rifa-01.jpg",
      alt: "El plantel de Juveniles posando frente al arco antes de un partido",
      cuerpo: [
        { t: "texto", v: "Ya está en la calle la rifa con la que el club cierra el año. Hay un talonario a nombre de cada jugadora y cada jugador, de Minis a Maxi: se retira en el club, en el horario de entrenamiento, y se lo pedís a tu entrenador o entrenadora. Que no quede ninguno sin el suyo." },
        { t: "destacado", v: "$700.000 · $500.000 · $230.000 · $70.000" },
        { t: "texto", v: "Cuatro premios en efectivo, de mayor a menor, y el sorteo en diciembre." },
        { t: "texto", v: "Se sortea a la vieja usanza, con los troqueles. Guardá el troquel de cada rifa que vendas: sin troquel, esa rifa no entra en el sorteo." },
        { t: "texto", v: "Vender es más fácil de lo que parece. La familia, los vecinos, el kiosco de la esquina, los compañeros de trabajo, el grupo del colegio. Contá que es por el club y que los premios son en efectivo: el número se vende solo." },
        { t: "texto", v: "Y si no jugás pero venís a la cancha, también podés comprar: preguntale a cualquiera de las chicas o los chicos, todos tienen su talonario encima." },
        { t: "texto", v: "Dudas, cambios de talonario o rifas que se te terminaron: hablá con tu entrenador o escribinos por el WhatsApp del club." }
      ]
    },
    {
      slug: "casa-del-handball-sagrado-corazon",
      fecha: "2026-09-24",
      etiqueta: "Primera damas",
      titulo: "La Primera juega en la Casa del Handball y va por televisión",
      copete: "Las dirigidas por Christian Gull abren la fecha 8 el viernes a las 20:00, contra Sagrado Corazón, en el estadio de FeMeBal. Lo pasa FemebalTV y los menores de 17 con la camiseta del club entran gratis.",
      foto: "fotos/noticias/2026-09-casa-del-handball-01.jpg",
      alt: "Una jugadora de Primera damas salta a rematar entre dos rivales",
      cuerpo: [
        { t: "texto", v: "La fecha 8 del Clausura nos saca de Don Bosco 116. Somos locales igual, pero se juega en la Casa del Handball Argentino, el estadio de FeMeBal en el Parque Olímpico de la Juventud. Cambia la cancha, no la tribuna." },
        { t: "texto", v: "Es uno de los dos partidos televisados del viernes. La Primera abre la jornada a las 20:00 contra Sagrado Corazón, de Florencio Varela, y se puede seguir por FemebalTV." },
        { t: "foto", v: "fotos/noticias/2026-09-casa-del-handball-02.jpg", alt: "Las jugadoras de Primera damas abrazadas en la charla previa al partido", pie: "La charla de siempre, esta vez en otra cancha." },
        { t: "texto", v: "El equipo de Gull llega segundo en el Clausura, con 18 puntos en siete fechas, y primero en la tabla anual. Hoy está en zona de ascenso a la Liga de Honor Plata, así que sumar de a tres en la recta final del torneo no es un detalle." },
        { t: "texto", v: "Enfrente viene Sagrado Corazón, undécimo, que pelea por meterse en el Super 8. En el Apertura las nuestras se lo llevaron 36 a 25." },
        { t: "destacado", v: "Los menores de 17 con la camiseta del club no pagan entrada." },
        { t: "texto", v: "Es para que vayan todas las inferiores a alentar: camiseta puesta y a la tribuna." },
        { t: "texto", v: "Para ir: Av. Roca 4170. La entrada general sale $7.000 y se paga en efectivo, con QR, débito o crédito. No se entra con comida, pero hay stand gastronómico adentro y el equipo de mate pasa sin problema." },
        { t: "texto", v: "Después, a las 21:45, la jornada sigue con el masculino entre Muñiz y Grilli, dos que están peleando abajo." },
        { t: "link", v: "https://www.instagram.com/p/Ddpp88Qmjlb/", texto: "El anuncio de la fecha, en el Instagram de FeMeBal" }
      ]
    },
    {
      slug: "primavera-minis-infantiles",
      fecha: "2026-09-22",
      etiqueta: "Formativas",
      titulo: "Las Minis y las Infantiles le dieron la bienvenida a la primavera",
      copete: "Entrenamiento temático, accesorios de primavera y una jornada de juegos y mucho handball.",
      foto: "fotos/noticias/2026-09-primavera-01.jpg",
      alt: "Las jugadoras de Minis e Infantiles posando frente al arco con vinchas de flores y accesorios de primavera",
      pie: "Toda la tira formativa, antes de empezar los juegos.",
      cuerpo: [
        { t: "texto", v: "Las Minis y las Infantiles entrenaron con temática de primavera. Cada una vino con sus accesorios: vinchas de flores, guirnaldas, lentes y orejitas." },
        { t: "texto", v: "Fue una jornada de juegos y mucho handball, de esas que hacen que las más chicas se queden con ganas de volver el martes." },
        { t: "destacado", v: "Así se arma el club desde abajo: jugando." },
        { t: "link", v: "https://instagram.com/adb.handball", texto: "Más fotos en el Instagram del club" }
      ]
    }
  ],

  // ============ GALERÍA ============
  // Un álbum por categoría, y adentro una entrada por fecha (partido): rival, condición,
  // quién sacó las fotos y las fotos. No siempre es el mismo fotógrafo, por eso el crédito
  // va por fecha. Las fotos entran con herramientas/fotos-galeria.js desde fotos/Partidos/
  // (originales, ignoradas): las exporta a 1600 px, bajo 300 KB, y arma esta lista.
  // fotografos: nombre → Instagram (o "" si no tiene). El crédito linkea ahí.
  // Cada foto: { src, alt (qué se ve, en castellano), alto:true si es vertical }.
  galeria: {
    fotografos: {
      "Male Acosta": "https://instagram.com/maaleacosta",
      "Dulce Méndez Terres": "https://instagram.com/dulcephfotografia",
      "Melanie Weber": "https://instagram.com/melweber.ph",
      "Maxy Canteros": "https://instagram.com/maxyyft",
      "JZ Audiovisuales": "https://instagram.com/jz_audiovisuales",
      "Mati": "https://instagram.com/tuteraw_",
      "Julieta Meana": "https://instagram.com/julimeanafotos"
    },
    albumes: [
      { titulo:"Minis", fechas:[] },
      { titulo:"Infantiles", fechas:[] },
      { titulo:"Menores", fechas:[] },
      { titulo:"Cadetas", fechas:[] },
      { titulo:"Juveniles", fechas:[
        { f:"2026-08-09", rival:"Círculo de Villa Devoto", c:"V", fotografo:"Dulce Méndez Terres", fotos:[
          { src:"fotos/juveniles/2026-08-09-01.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 1)" },
          { src:"fotos/juveniles/2026-08-09-02.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 2)" },
          { src:"fotos/juveniles/2026-08-09-03.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 3)" },
          { src:"fotos/juveniles/2026-08-09-04.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 4)" },
          { src:"fotos/juveniles/2026-08-09-05.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 5)" },
          { src:"fotos/juveniles/2026-08-09-06.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 6)" },
          { src:"fotos/juveniles/2026-08-09-07.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 7)" },
          { src:"fotos/juveniles/2026-08-09-08.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 8)" },
          { src:"fotos/juveniles/2026-08-09-09.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 9)" },
          { src:"fotos/juveniles/2026-08-09-10.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 10)" },
          { src:"fotos/juveniles/2026-08-09-11.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 11)" },
          { src:"fotos/juveniles/2026-08-09-12.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 12)" },
          { src:"fotos/juveniles/2026-08-09-13.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 13)" },
          { src:"fotos/juveniles/2026-08-09-14.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 14)" },
          { src:"fotos/juveniles/2026-08-09-15.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 15)" },
          { src:"fotos/juveniles/2026-08-09-16.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 16)" },
          { src:"fotos/juveniles/2026-08-09-17.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 17)" },
          { src:"fotos/juveniles/2026-08-09-18.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 18)" },
          { src:"fotos/juveniles/2026-08-09-19.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 19)" },
          { src:"fotos/juveniles/2026-08-09-20.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 20)", alto:true },
          { src:"fotos/juveniles/2026-08-09-21.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 21)" },
          { src:"fotos/juveniles/2026-08-09-22.jpg", alt:"Juveniles contra Círculo de Villa Devoto, 09/08 de visitante (foto 22)" }
        ]}
      ] },
      { titulo:"Juniors", fechas:[
        { f:"2026-08-09", rival:"Círculo de Villa Devoto", c:"V", fotografo:"Dulce Méndez Terres", fotos:[
          { src:"fotos/juniors/2026-08-09-01.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 1)" },
          { src:"fotos/juniors/2026-08-09-02.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 2)" },
          { src:"fotos/juniors/2026-08-09-03.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 3)" },
          { src:"fotos/juniors/2026-08-09-04.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 4)", alto:true },
          { src:"fotos/juniors/2026-08-09-05.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 5)" },
          { src:"fotos/juniors/2026-08-09-06.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 6)" },
          { src:"fotos/juniors/2026-08-09-07.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 7)" },
          { src:"fotos/juniors/2026-08-09-08.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 8)" },
          { src:"fotos/juniors/2026-08-09-09.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 9)" },
          { src:"fotos/juniors/2026-08-09-10.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 10)" },
          { src:"fotos/juniors/2026-08-09-11.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 11)" },
          { src:"fotos/juniors/2026-08-09-12.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 12)" },
          { src:"fotos/juniors/2026-08-09-13.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 13)" },
          { src:"fotos/juniors/2026-08-09-14.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 14)" },
          { src:"fotos/juniors/2026-08-09-15.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 15)" },
          { src:"fotos/juniors/2026-08-09-16.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 16)" },
          { src:"fotos/juniors/2026-08-09-17.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 17)" },
          { src:"fotos/juniors/2026-08-09-18.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 18)" },
          { src:"fotos/juniors/2026-08-09-19.jpg", alt:"Juniors contra Círculo de Villa Devoto, 09/08 de visitante (foto 19)" }
        ]}
      ] },
      { titulo:"Primera damas", fechas:[
        { f:"2026-09-25", rival:"Sagrado Corazón", c:"L", fotografo:"Mati", fotos:[
          { src:"fotos/primera-damas/2026-09-25-01.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 1)" },
          { src:"fotos/primera-damas/2026-09-25-02.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 2)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-03.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 3)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-04.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 4)" },
          { src:"fotos/primera-damas/2026-09-25-05.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 5)" },
          { src:"fotos/primera-damas/2026-09-25-06.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 6)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-07.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 7)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-08.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 8)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-09.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 9)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-10.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 10)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-11.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 11)" },
          { src:"fotos/primera-damas/2026-09-25-12.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 12)" },
          { src:"fotos/primera-damas/2026-09-25-13.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 13)" },
          { src:"fotos/primera-damas/2026-09-25-14.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 14)" },
          { src:"fotos/primera-damas/2026-09-25-15.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 15)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-16.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 16)", alto:true },
          { src:"fotos/primera-damas/2026-09-25-17.jpg", alt:"Primera damas contra Sagrado Corazón, 25/09 de local (foto 17)", alto:true }
        ]},
        { f:"2026-08-22", rival:"Dorrego", c:"V", fotografo:"Melanie Weber", fotos:[
          { src:"fotos/primera-damas/2026-08-22-01.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 1)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-02.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 2)" },
          { src:"fotos/primera-damas/2026-08-22-03.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 3)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-04.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 4)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-05.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 5)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-06.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 6)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-07.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 7)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-08.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 8)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-09.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 9)" },
          { src:"fotos/primera-damas/2026-08-22-10.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 10)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-11.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 11)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-12.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 12)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-13.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 13)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-14.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 14)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-15.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 15)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-16.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 16)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-17.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 17)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-18.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 18)", alto:true },
          { src:"fotos/primera-damas/2026-08-22-19.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 19)" },
          { src:"fotos/primera-damas/2026-08-22-20.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 20)" },
          { src:"fotos/primera-damas/2026-08-22-21.jpg", alt:"Primera damas contra Dorrego, 22/08 de visitante (foto 21)" }
        ]},
        { f:"2026-08-15", rival:"San Fernando", c:"L", fotografo:"Julieta Meana", fotos:[
          { src:"fotos/primera-damas/2026-08-15-01.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 1)" },
          { src:"fotos/primera-damas/2026-08-15-02.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 2)" },
          { src:"fotos/primera-damas/2026-08-15-03.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 3)", alto:true },
          { src:"fotos/primera-damas/2026-08-15-04.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 4)", alto:true },
          { src:"fotos/primera-damas/2026-08-15-05.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 5)", alto:true },
          { src:"fotos/primera-damas/2026-08-15-06.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 6)", alto:true },
          { src:"fotos/primera-damas/2026-08-15-07.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 7)", alto:true },
          { src:"fotos/primera-damas/2026-08-15-08.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 8)" },
          { src:"fotos/primera-damas/2026-08-15-09.jpg", alt:"Primera damas contra San Fernando, 15/08 de local (foto 9)" }
        ]},
        { f:"2026-08-08", rival:"Talleres", c:"V", fotografo:"Maxy Canteros", fotos:[
          { src:"fotos/primera-damas/2026-08-08-01.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 1)" },
          { src:"fotos/primera-damas/2026-08-08-02.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 2)" },
          { src:"fotos/primera-damas/2026-08-08-03.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 3)", alto:true },
          { src:"fotos/primera-damas/2026-08-08-04.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 4)", alto:true },
          { src:"fotos/primera-damas/2026-08-08-05.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 5)", alto:true },
          { src:"fotos/primera-damas/2026-08-08-06.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 6)", alto:true },
          { src:"fotos/primera-damas/2026-08-08-07.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 7)", alto:true },
          { src:"fotos/primera-damas/2026-08-08-08.jpg", alt:"Primera damas contra Talleres, 08/08 de visitante (foto 8)", alto:true }
        ]}
      ] },
      { titulo:"Tercera damas", fechas:[] },
      { titulo:"Cuarta caballeros", fechas:[
        { f:"2026-10-12", rival:"Talleres", c:"L", fotografo:"Julieta Meana", fotos:[
          { src:"fotos/cuarta-caballeros/2026-10-12-01.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 1)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-02.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 2)" },
          { src:"fotos/cuarta-caballeros/2026-10-12-03.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 3)" },
          { src:"fotos/cuarta-caballeros/2026-10-12-04.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 4)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-05.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 5)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-06.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 6)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-07.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 7)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-08.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 8)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-09.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 9)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-10.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 10)" },
          { src:"fotos/cuarta-caballeros/2026-10-12-11.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 11)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-12.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 12)" },
          { src:"fotos/cuarta-caballeros/2026-10-12-13.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 13)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-14.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 14)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-15.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 15)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-16.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 16)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-17.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 17)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-18.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 18)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-10-12-19.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 19)" },
          { src:"fotos/cuarta-caballeros/2026-10-12-20.jpg", alt:"Cuarta caballeros contra Talleres, 12/10 de local (foto 20)", alto:true }
        ]},
        { f:"2026-09-13", rival:"Ferrocarril Mitre", c:"L", fotografo:"Male Acosta", fotos:[
          { src:"fotos/cuarta-caballeros/2026-09-13-01.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 1)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-02.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 2)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-03.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 3)" },
          { src:"fotos/cuarta-caballeros/2026-09-13-04.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 4)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-05.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 5)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-06.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 6)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-07.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 7)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-08.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 8)" },
          { src:"fotos/cuarta-caballeros/2026-09-13-09.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 9)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-10.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 10)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-11.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 11)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-12.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 12)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-13.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 13)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-09-13-14.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 14)" },
          { src:"fotos/cuarta-caballeros/2026-09-13-15.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 15)" },
          { src:"fotos/cuarta-caballeros/2026-09-13-16.jpg", alt:"Cuarta caballeros contra Ferrocarril Mitre, 13/09 de local (foto 16)" }
        ]},
        { f:"2026-08-16", rival:"Dep. Laferrere", c:"L", fotografo:"JZ Audiovisuales", fotos:[
          { src:"fotos/cuarta-caballeros/2026-08-16-01.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 1)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-02.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 2)", alto:true },
          { src:"fotos/cuarta-caballeros/2026-08-16-03.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 3)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-04.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 4)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-05.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 5)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-06.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 6)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-07.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 7)" },
          { src:"fotos/cuarta-caballeros/2026-08-16-08.jpg", alt:"Cuarta caballeros contra Dep. Laferrere, 16/08 de local (foto 8)", alto:true }
        ]}
      ]},
      { titulo:"Maxihandball", fechas:[] }
    ]
  },

  // ⚠️ Los beneficios son ejemplos. Acordá cada uno con el comercio antes de publicar.
  beneficios: [
    { marca:"La Conocida", rubro:"Parrilla y vermutería", oferta:"15% de descuento en el salón", letra:"De lunes a jueves. No acumulable con otras promos.", codigo:"BOSCO15" },
    { marca:"Delicias Doradas", rubro:"Panadería", oferta:"Docena de facturas al precio de 10", letra:"Presentando el código en el mostrador.", codigo:"BOSCO12" },
    { marca:"Santa Paz", rubro:"Kinesiología y rehabilitación", oferta:"Primera consulta sin cargo", letra:"Para jugadores y familiares directos.", codigo:"BOSCOKINE" },
    { marca:"INK 360", rubro:"Central gráfica", oferta:"20% en trabajos de impresión", letra:"Pedidos mayores a una unidad.", codigo:"BOSCO360" },
    { marca:"Century 21 Sunset", rubro:"Inmobiliaria", oferta:"Tasación sin cargo", letra:"Zona Bernal, Quilmes y Don Bosco.", codigo:"BOSCOC21" },
    { marca:"Agua Tronador", rubro:"Bidones y dispensers", oferta:"Primer bidón bonificado", letra:"Clientes nuevos de la zona.", codigo:"BOSCOAGUA" }
  ],

  // Muro de sponsors de la temporada 2026. Son acuerdos anteriores al plan de
  // sponsoreo (que arranca en 2027), por eso siguen agrupados por categoría y no
  // por nivel. Por cada marca:
  //   n            nombre, siempre.
  //   logo         archivo en fotos/sponsors/, por ejemplo "fotos/sponsors/ladran-sancho.png".
  //                Vacío = se muestra el nombre en texto.
  //   url          Instagram o sitio del sponsor. Vacío = la tarjeta lleva al Club de Beneficios.
  //   fondoOscuro  true si el logo es claro y necesita la tarjeta azul para verse.
  tiers: [
    { titulo:"Sponsor principal", marcas:[
      { n:"Ladran Sancho", destacado:true, logo:"fotos/sponsors/ladran-sancho.png", url:"https://instagram.com/ladran.sancho25", fondoOscuro:false }
    ]},
    { titulo:"Minis", marcas:[
      { n:"Administración Palmieri", logo:"fotos/sponsors/administracion-palmieri.png", url:"", fondoOscuro:false },
      { n:"Century 21 Sunset",       logo:"fotos/sponsors/century-21.png",              url:"", fondoOscuro:false },
      { n:"INK 360",                 logo:"fotos/sponsors/ink-360.png",                 url:"", fondoOscuro:false },
      { n:"La Conocida",             logo:"fotos/sponsors/parrilla-la-conocida.png",    url:"", fondoOscuro:false }
    ]},
    { titulo:"Infantiles", marcas:[
      { n:"A lo Rabal",                        logo:"fotos/sponsors/a-lo-rabal.png",                   url:"https://instagram.com/alorabal", fondoOscuro:false },
      { n:"Cortinas Calchaquí",                logo:"fotos/sponsors/cortinas-calchaqui.png",           url:"", fondoOscuro:false },
      { n:"Expreso Vitale",                    logo:"fotos/sponsors/expreso-vitale.png",               url:"https://instagram.com/expresovitale_", fondoOscuro:false },
      { n:"Mundo Dental",                      logo:"fotos/sponsors/mundo-dental.png",                 url:"https://instagram.com/mundodental.bernal", fondoOscuro:false },
      { n:"Kinesiología Lic. Valeria Trelles", logo:"fotos/sponsors/valeria-trelles-kinesiologia.png", url:"", fondoOscuro:false }
    ]},
    { titulo:"Menores", marcas:[
      { n:"Expreso Vitale", logo:"fotos/sponsors/expreso-vitale.png", url:"https://instagram.com/expresovitale_", fondoOscuro:false },
      { n:"Fior Pilates",   logo:"fotos/sponsors/fior-pilates.png",   url:"https://instagram.com/studiofiorpilates", fondoOscuro:false },
      { n:"Ladran Sancho",  logo:"fotos/sponsors/ladran-sancho.png",  url:"https://instagram.com/ladran.sancho25", fondoOscuro:false },
      { n:"Núcleo Deportes",logo:"fotos/sponsors/nucleo-deportes.png",url:"https://instagram.com/nucleocentrodedeportes", fondoOscuro:false },
      { n:"Via Cosenza",    logo:"fotos/sponsors/via-cosenza.png",    url:"https://instagram.com/viacosenza", fondoOscuro:false }
    ]},
    { titulo:"Cadetas", marcas:[
      { n:"Body Bernal",   logo:"fotos/sponsors/body-bernal.png",   url:"https://instagram.com/bodybernal", fondoOscuro:false },
      { n:"Nelo Café",     logo:"fotos/sponsors/nelo-cafe.png",     url:"", fondoOscuro:false },
      { n:"Ladran Sancho", logo:"fotos/sponsors/ladran-sancho.png", url:"https://instagram.com/ladran.sancho25", fondoOscuro:false },
      { n:"Neobrokers",    logo:"fotos/sponsors/neobrokers.png",    url:"https://instagram.com/neobrokerseguros", fondoOscuro:false },
      { n:"Sr. Cartel",    logo:"fotos/sponsors/senor-cartel.png",  url:"https://instagram.com/srcarteloficial", fondoOscuro:false },
      { n:"Via Cosenza",   logo:"fotos/sponsors/via-cosenza.png",   url:"https://instagram.com/viacosenza", fondoOscuro:false }
    ]},
    { titulo:"Juveniles", marcas:[
      { n:"AB Transbelt · Autogoma Bernal", logo:"fotos/sponsors/autogoma-bernal-transvelt.png", url:"https://instagram.com/ab_transbelt", fondoOscuro:false },
      { n:"Granja del Este",                logo:"fotos/sponsors/granja-del-este.png",           url:"", fondoOscuro:false },
      { n:"Grupo Uno",                      logo:"fotos/sponsors/grupo-uno.png",                 url:"", fondoOscuro:false },
      { n:"La Asunción",                    logo:"fotos/sponsors/la-asuncion.png",               url:"", fondoOscuro:false },
      { n:"Ladran Sancho",                  logo:"fotos/sponsors/ladran-sancho.png",             url:"https://instagram.com/ladran.sancho25", fondoOscuro:false },
      { n:"Le Coin",                        logo:"fotos/sponsors/le-coin.png",                   url:"https://instagram.com/lecoin.cafeteria", fondoOscuro:false },
      { n:"Morty's Burgers",                logo:"fotos/sponsors/morty-s.png",                   url:"https://instagram.com/mortys.burgers", fondoOscuro:false }
    ]},
    { titulo:"Juniors", marcas:[
      { n:"A los Mandarines", logo:"fotos/sponsors/a-los-mandarines.png", url:"https://instagram.com/alosmandarines.quilmes", fondoOscuro:false },
      { n:"Acimet",           logo:"fotos/sponsors/acimet.png",           url:"https://acimet.com.ar", fondoOscuro:false },
      { n:"Cosentino",        logo:"fotos/sponsors/cosentino.png",        url:"", fondoOscuro:false },
      { n:"Paher Plásticos",  logo:"fotos/sponsors/paher-plasticos.png",  url:"", fondoOscuro:false },
      { n:"Agua Tronador",    logo:"fotos/sponsors/tronador.png",         url:"https://instagram.com/aguatronador", fondoOscuro:false }
    ]},
    { titulo:"Primera damas", marcas:[
      { n:"Franco Liontix",         logo:"fotos/sponsors/franco-lionti.png",                url:"https://instagram.com/francoliontix", fondoOscuro:false },
      { n:"Cimino y Costantini",    logo:"fotos/sponsors/cimino-y-costantini.png",          url:"https://instagram.com/ciminoycostantini", fondoOscuro:false },
      { n:"Agua Tronador",          logo:"fotos/sponsors/tronador.png",                     url:"https://instagram.com/aguatronador", fondoOscuro:false },
      { n:"Delicias Doradas",       logo:"fotos/sponsors/delicias-doradas.png",             url:"https://instagram.com/delicias_doradas", fondoOscuro:false },
      { n:"De Cascia",              logo:"fotos/sponsors/de-cascia.png",                    url:"https://instagram.com/decascia", fondoOscuro:false },
      { n:"Carnevale",              logo:"fotos/sponsors/carnevale.png",                    url:"https://instagram.com/carnevale.ok", fondoOscuro:false },
      { n:"Lic. Kine Vale Trelles", logo:"fotos/sponsors/valeria-trelles-kinesiologia.png", url:"", fondoOscuro:false }
    ]},
    { titulo:"Tercera damas", marcas:[
      { n:"Textil Calchaquí",       logo:"fotos/sponsors/cortinas-calchaqui.png",     url:"https://instagram.com/textilcalchaqui.arg", fondoOscuro:false },
      { n:"Supermercado Magdalena", logo:"fotos/sponsors/magdalena-supermercado.png", url:"https://instagram.com/supermermercado_magdalena", fondoOscuro:false },
      { n:"Sorar RRHH",             logo:"fotos/sponsors/sora-rrhh.png",              url:"https://instagram.com/sorarrhh", fondoOscuro:false },
      { n:"JL Javier López",        logo:"fotos/sponsors/javier-lopez.png",           url:"https://instagram.com/jl_javierlopez", fondoOscuro:false },
      { n:"Bernuts",                logo:"fotos/sponsors/bernutss.png",               url:"https://instagram.com/bernutss", fondoOscuro:false },
      { n:"Agua Tronador",          logo:"fotos/sponsors/tronador.png",               url:"https://instagram.com/aguatronador", fondoOscuro:false }
    ]},
    { titulo:"Cuarta caballeros", marcas:[
      { n:"Ladran Sancho",        logo:"fotos/sponsors/ladran-sancho.png", url:"https://instagram.com/ladran.sancho25", fondoOscuro:false },
      { n:"Svencen Propiedades",  logo:"fotos/sponsors/svencen.png",       url:"https://instagram.com/svencenpropiedades", fondoOscuro:false }
    ]},
    { titulo:"Maxihandball", marcas:[
      { n:"Inti Bernal",      logo:"fotos/sponsors/inti-bernal.png", url:"https://instagram.com/inti_bernal", fondoOscuro:false },
      { n:"Lalomatic",        logo:"fotos/sponsors/lalomatic.png",   url:"https://instagram.com/lalomatic.ok", fondoOscuro:false },
      { n:"Redbee",           logo:"fotos/sponsors/redbee.png",      url:"https://instagram.com/redbeestudios", fondoOscuro:false },
      { n:"Graferme Gráfica", logo:"fotos/sponsors/graferne.png",    url:"https://instagram.com/grafernegrafica", fondoOscuro:false },
      { n:"Santa Paz",        logo:"fotos/sponsors/santa-paz.png",   url:"https://instagram.com/centro.santa.paz", fondoOscuro:false }
    ]}
  ],

  // Edades según las categorías del handball: Minis hasta 9-10, Infantiles 11-12, Menores 13-14,
  // Cadetas 15-16, Juveniles 17-18, Juniors (Sub-21) hasta 21, Mayores desde 19, Maxi +30.
  // Horarios según la planilla "Temporada 2026" del club (septiembre 2026).
  // Las que tienen especial:true no cuentan en el total de categorías que muestra el sitio.
  categorias: [
    { n:"Iniciación", e:"Para arrancar, de 11 a 17 años", dt:"Joel Szczur · Julieta Zárate", h:"Lunes y miércoles, 17:30 a 18:30 y 18:30 a 19:30 (por edad: 11-13, 14-15 y 16-17)" },
    { n:"Minis", e:"9 y 10 años", dt:"Paula Glisciak", h:"Martes y jueves, 17:30 a 18:30" },
    { n:"Infantiles", e:"11 y 12 años", dt:"Cecilia Esquivel · Asist. Julieta Zárate", h:"Martes, jueves y viernes, 17:30 a 19:00" },
    { n:"Menores", e:"13 y 14 años", dt:"Iván Piscopo · Asist. Cecilia Esquivel · PF Agustín Valado", h:"Martes y jueves, 17:30 a 20:00 (físico 17:30 a 18:30) · Viernes, 17:30 a 19:00" },
    { n:"Cadetas", e:"15 y 16 años", dt:"Iván Piscopo · Asist. Cecilia Esquivel · PF Agustín Valado", h:"Martes y jueves, 18:30 a 20:30 (físico 18:30 a 19:30) · Viernes, 18:30 a 20:00" },
    { n:"Juveniles", e:"17 y 18 años", dt:"Iván Piscopo · PF Agustín Valado", h:"Martes y jueves, 18:30 a 20:30 (físico 18:30 a 19:30) · Viernes, 18:30 a 20:00" },
    { n:"Juniors", e:"Sub-21, hasta 21 años", dt:"Joel Szczur · PF Facundo Fariña", h:"Entrenan con Juveniles · Viernes, 21:00 a 21:45, solo Juniors" },
    { n:"Primera damas", e:"Mayores · 1º División", dt:"Christian Gull · PF Facundo Fariña", h:"Martes y jueves, 20:30 a 23:00 (físico 20:30 a 21:30) · Viernes, 20:00 a 21:00" },
    { n:"Tercera damas", e:"Mayores · 3º División", dt:"María José Daneri · PF Facundo Fariña", h:"Martes y jueves, 19:30 a 22:00 (físico 19:30 a 20:30) · Viernes, 21:45 a 23:00" },
    { n:"Cuarta caballeros", e:"Mayores · 4º División", dt:"Joel Szczur", h:"Lunes y miércoles, 21:30 a 23:00" },
    { n:"Maxihandball", e:"Femenino, +30", dt:"Iván Piscopo · PF Joel Szczur", h:"Lunes y miércoles, 19:30 a 21:30 (físico 19:30 a 20:00)" },
    { n:"Arqueras", e:"Entrenamiento específico", dt:"Nicolás Lizarraga", h:"Martes y jueves, en dos bloques: 19:30 a 20:00 y 20:00 a 20:30", especial:true }   // no cuenta como categoría
  ],

  staff: [
    { n:"Jimmy Righi", r:"Coordinador" },
    { n:"Iván Piscopo", r:"Coordinador · DT menores, cadetas, juveniles y maxi" },
    { n:"Christian Gull", r:"DT Primera damas" },
    { n:"María José Daneri", r:"DT Tercera damas" },
    { n:"Joel Szczur", r:"DT juniors y Cuarta caballeros · PF maxi" },
    { n:"Cecilia Esquivel", r:"DT infantiles · asistente de menores y cadetas" },
    { n:"Paula Glisciak", r:"DT minis" },
    { n:"Julieta Zárate", r:"Asistente de infantiles" },
    { n:"Facundo Fariña", r:"PF de juniors y mayores" },
    { n:"Agustín Valado", r:"PF de menores, cadetas y juveniles" },
    { n:"Nicolás Lizarraga", r:"Entrenador de arqueras" }
  ],

  // ⚠️ Poné tus números reales antes de mostrarle esto a un sponsor.
  // Los usan index.html y plan-sponsoreo.html. El de partidos de local se calcula
  // solo desde el fixture: la cantidad cambia cada torneo.
  numeros: [
    { b:"2.744", l:"seguidores en Instagram, casi todos de Quilmes y Bernal" },
    { b:"150+", l:"jugadoras y jugadores en {categorias} categorías" },   // {categorias} se reemplaza por el total real
    { calc:"local", l:"partidos de local este torneo" },   // se calcula solo desde el fixture
    { b:"600+", l:"familias del club y del colegio en la comunidad" }
  ],

  // Los cuatro niveles del plan de sponsoreo. Mismos textos que plan-sponsoreo.html:
  // si cambia uno, cambiá el otro.
  paquetes: [
    { t:"Tribuna", p:"Para el comercio de la cuadra que quiere estar cerca.", destacado:false, items:[
      "Logo en el muro de sponsors de la web",
      "Tu beneficio en el Club de Beneficios del club",
      "Una historia en Instagram por mes",
      "Reporte mensual de cuánta gente vio tu marca y abrió tu cupón"
    ], cta:"Quiero estar cerca" },
    { t:"Cancha", p:"Para el que quiere que lo vean todos los fines de semana.", destacado:false, items:[
      "Todo lo del nivel Tribuna",
      "Banner en la cancha en todos los partidos de local",
      "Logo en los flyers de fixture y resultados",
      "Presentás dos fechas al año en la portada de la web",
      "Mención en el newsletter de los jueves"
    ], cta:"Quiero estar en la cancha" },
    { t:"Camiseta", p:"Para la marca que quiere quedarse todo el año.", destacado:true, items:[
      "Todo lo del nivel Cancha",
      "Tu logo en una posición de la camiseta, en todas las categorías",
      "Exclusividad en tu rubro",
      "Presentás la votación de la figura un mes al año",
      "Una producción de fotos con un plantel"
    ], cta:"Hablemos del año" },
    { t:"Sensus", p:"Un solo sponsor por temporada. El que le pone el nombre al año.", destacado:false, items:[
      "Todo lo del nivel Camiseta",
      "El pecho de la camiseta, en todas las categorías",
      "Naming de la copa de pretemporada del club",
      "Presentás el marcador de la web todo el año",
      "Presencia en todas las comunicaciones del club"
    ], cta:"Hablemos de Sensus" }
  ]
};

// Un plantel con mismoFixtureQue:"id" juega las mismas fechas que ese otro plantel (una tira).
DATOS.planteles.forEach(p => {
  if (p.mismoFixtureQue) p.partidos = DATOS.planteles.find(x => x.id === p.mismoFixtureQue).partidos;
});

import type { DatosNexo, Configuracion } from "./types";

// Fechas relativas a "ahora" para que la demo siempre se vea reciente.
function atras(dias: number, horas = 10, minutos = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  d.setHours(horas, minutos, 0, 0);
  return d.toISOString();
}

export function datosIniciales(): DatosNexo {
  return {
    estudio: {
      id: "estudio-jurne",
      nombre: "Jurne Studio",
      integrantes: [
        {
          id: "integrante-julian",
          nombre: "Julián Aguirre",
          email: "julian@jurne.studio",
          rol: "propietario",
        },
        {
          id: "integrante-mora",
          nombre: "Mora Delgado",
          email: "mora@jurne.studio",
          rol: "editor",
        },
        {
          id: "integrante-tomas",
          nombre: "Tomás Ferreyra",
          email: "tomas@jurne.studio",
          rol: "editor",
        },
      ],
    },

    clientes: [
      {
        id: "cliente-alba",
        nombre: "Valentina Ríos",
        empresa: "Editorial Alba",
        email: "valentina@editorialalba.com",
        telefono: "+54 11 4321 8890",
        rol: "Directora editorial",
        estadoInvitacion: "invitado",
      },
      {
        id: "cliente-bruma",
        nombre: "Martín Duarte",
        empresa: "Café Bruma",
        email: "martin@cafebruma.com",
        telefono: "+54 351 5566 2233",
        rol: "Fundador",
        estadoInvitacion: "invitado",
      },
      {
        id: "cliente-nebula",
        nombre: "Lucía Ferrer",
        empresa: "Nébula",
        email: "lucia@nebula.app",
        telefono: "+54 11 6090 1122",
        rol: "Head de producto",
        estadoInvitacion: "pendiente",
      },
    ],

    proyectos: [
      {
        id: "proyecto-editorial",
        nombre: "Rediseño web editorial",
        clienteId: "cliente-alba",
        descripcion:
          "Rediseño integral del sitio de la editorial, con foco en la lectura, la navegación por colecciones y el archivo histórico.",
        estado: "activo",
        createdAt: atras(24),
        updatedAt: atras(0, 9, 20),
      },
      {
        id: "proyecto-bruma",
        nombre: "Identidad visual — Café Bruma",
        clienteId: "cliente-bruma",
        descripcion:
          "Identidad de marca para una cafetería de especialidad: logotipo, paleta, tipografía y sistema de piezas.",
        estado: "activo",
        createdAt: atras(18),
        updatedAt: atras(1, 15, 5),
      },
      {
        id: "proyecto-nebula",
        nombre: "Landing de lanzamiento",
        clienteId: "cliente-nebula",
        descripcion:
          "Página de lanzamiento de la nueva aplicación, con captura de leads y mensaje de producto.",
        estado: "activo",
        createdAt: atras(9),
        updatedAt: atras(2, 11, 40),
      },
      {
        id: "proyecto-alba-institucional",
        nombre: "Sitio institucional",
        clienteId: "cliente-alba",
        descripcion:
          "Sitio institucional de la editorial: quiénes somos, catálogo y contacto.",
        estado: "finalizado",
        createdAt: atras(40),
        updatedAt: atras(12, 17, 30),
      },
    ],

    entregables: [
      {
        id: "entrega-identidad",
        proyectoId: "proyecto-editorial",
        nombre: "Propuesta de identidad visual",
        indicaciones:
          "Revisá la dirección visual propuesta. Prestá atención al sistema tipográfico y a la paleta aplicada a la portada y al índice.",
        token: "alba-identidad-8k2",
        createdAt: atras(7, 10, 0),
        updatedAt: atras(0, 9, 20),
        versiones: [
          {
            id: "ver-identidad-1",
            numero: 1,
            contenido: {
              tipo: "archivo",
              nombreArchivo: "propuesta-identidad-v1",
              extension: "pdf",
              descripcion: "Propuesta de identidad visual — primera entrega.",
            },
            indicaciones:
              "Revisá la dirección visual propuesta y comentanos qué ajustes harías.",
            estado: "cambios",
            createdAt: atras(7, 10, 0),
            publicadaAt: atras(7, 10, 0),
          },
          {
            id: "ver-identidad-2",
            numero: 2,
            contenido: {
              tipo: "archivo",
              nombreArchivo: "propuesta-identidad-v2",
              extension: "pdf",
              descripcion: "Propuesta actualizada según la devolución.",
            },
            indicaciones:
              "Ajustamos la paleta hacia tonos más cálidos y sumamos una variante del logotipo. ¿Te cierra?",
            estado: "pendiente",
            createdAt: atras(0, 9, 20),
            publicadaAt: atras(0, 9, 20),
          },
        ],
      },
      {
        id: "entrega-home",
        proyectoId: "proyecto-editorial",
        nombre: "Diseño de la home",
        indicaciones:
          "Mirá la composición de la portada, el bloque de novedades y el pie. Podés navegar el prototipo.",
        token: "alba-home-4f7",
        createdAt: atras(5, 11, 0),
        updatedAt: atras(4, 16, 10),
        versiones: [
          {
            id: "ver-home-1",
            numero: 1,
            contenido: {
              tipo: "enlace",
              url: "https://www.figma.com/proto/ejemplo-home",
              descripcion: "Prototipo navegable de la home en Figma.",
            },
            indicaciones: "Recorré el prototipo y confirmá la estructura general.",
            estado: "aprobado",
            createdAt: atras(5, 11, 0),
            publicadaAt: atras(5, 11, 0),
          },
        ],
      },
      {
        id: "entrega-articulos",
        proyectoId: "proyecto-editorial",
        nombre: "Sección de artículos",
        indicaciones:
          "Plantilla de artículo largo con tipografía editorial, imágenes y notas al margen.",
        token: "alba-articulos-9m1",
        createdAt: atras(3, 14, 0),
        updatedAt: atras(3, 14, 0),
        versiones: [
          {
            id: "ver-articulos-1",
            numero: 1,
            contenido: {
              tipo: "enlace",
              url: "https://www.figma.com/proto/ejemplo-articulos",
              descripcion: "Prototipo de la plantilla de artículo.",
            },
            indicaciones: "Probá la lectura en ancho móvil y en escritorio.",
            estado: "pendiente",
            createdAt: atras(3, 14, 0),
            publicadaAt: atras(3, 14, 0),
          },
        ],
      },
      {
        id: "entrega-logotipo",
        proyectoId: "proyecto-bruma",
        nombre: "Sistema de logotipo",
        indicaciones:
          "Variantes del logotipo: principal, horizontal, isotipo y versión monocroma.",
        token: "bruma-logotipo-2c9",
        createdAt: atras(8, 12, 0),
        updatedAt: atras(6, 10, 45),
        versiones: [
          {
            id: "ver-logotipo-1",
            numero: 1,
            contenido: {
              tipo: "archivo",
              nombreArchivo: "cafe-bruma-logotipo",
              extension: "pdf",
              descripcion: "Sistema de logotipo completo en PDF.",
            },
            indicaciones: "Revisá las variantes y confirmá cuál usamos de base.",
            estado: "aprobado",
            createdAt: atras(8, 12, 0),
            publicadaAt: atras(8, 12, 0),
          },
        ],
      },
      {
        id: "entrega-papeleria",
        proyectoId: "proyecto-bruma",
        nombre: "Papelería y tarjetas",
        indicaciones:
          "Aplicación de la identidad a tarjetas, sobres y etiquetas de bolsas.",
        token: "bruma-papeleria-7t4",
        createdAt: atras(1, 16, 0),
        updatedAt: atras(1, 16, 0),
        versiones: [
          {
            id: "ver-papeleria-1",
            numero: 1,
            contenido: {
              tipo: "archivo",
              nombreArchivo: "cafe-bruma-papeleria",
              extension: "pdf",
              descripcion: "Borrador de papelería, aún sin publicar.",
            },
            indicaciones: "Revisá la aplicación de marca a las piezas impresas.",
            estado: "borrador",
            createdAt: atras(1, 16, 0),
          },
        ],
      },
      {
        id: "entrega-landing",
        proyectoId: "proyecto-nebula",
        nombre: "Landing principal",
        indicaciones:
          "Página de lanzamiento con hero, sección de features y formulario de registro.",
        token: "nebula-landing-6k8",
        createdAt: atras(2, 11, 40),
        updatedAt: atras(2, 11, 40),
        versiones: [
          {
            id: "ver-landing-1",
            numero: 1,
            contenido: {
              tipo: "enlace",
              url: "https://www.figma.com/proto/ejemplo-landing",
              descripcion: "Prototipo navegable de la landing.",
            },
            indicaciones: "Recorré la landing y confirmá el mensaje principal.",
            estado: "pendiente",
            createdAt: atras(2, 11, 40),
            publicadaAt: atras(2, 11, 40),
          },
        ],
      },
      {
        id: "entrega-institucional",
        proyectoId: "proyecto-alba-institucional",
        nombre: "Home y navegación",
        indicaciones: "Estructura general del sitio institucional.",
        token: "alba-institucional-3a5",
        createdAt: atras(14, 10, 0),
        updatedAt: atras(12, 17, 30),
        versiones: [
          {
            id: "ver-institucional-1",
            numero: 1,
            contenido: {
              tipo: "archivo",
              nombreArchivo: "sitio-institucional-home",
              extension: "pdf",
              descripcion: "Home y navegación del sitio institucional.",
            },
            indicaciones: "Confirmá la estructura general.",
            estado: "aprobado",
            createdAt: atras(14, 10, 0),
            publicadaAt: atras(14, 10, 0),
          },
        ],
      },
    ],

    decisiones: [
      {
        id: "decision-identidad-1",
        versionId: "ver-identidad-1",
        entregableId: "entrega-identidad",
        tipo: "cambios",
        comentario:
          "Nos gusta la dirección, pero la paleta se siente fría para una editorial literaria. ¿Podemos probar tonos más cálidos en las portadas?",
        autor: "Valentina Ríos",
        fecha: atras(6, 15, 30),
      },
      {
        id: "decision-home-1",
        versionId: "ver-home-1",
        entregableId: "entrega-home",
        tipo: "aprobado",
        comentario: "La composición de la portada quedó perfecta.",
        autor: "Valentina Ríos",
        fecha: atras(4, 16, 10),
      },
      {
        id: "decision-logotipo-1",
        versionId: "ver-logotipo-1",
        entregableId: "entrega-logotipo",
        tipo: "aprobado",
        comentario: "Vamos con la variante horizontal. Aprobado.",
        autor: "Martín Duarte",
        fecha: atras(6, 10, 45),
      },
      {
        id: "decision-institucional-1",
        versionId: "ver-institucional-1",
        entregableId: "entrega-institucional",
        tipo: "aprobado",
        comentario: "Estructura confirmada.",
        autor: "Valentina Ríos",
        fecha: atras(12, 17, 30),
      },
    ],

    eventos: [
      {
        id: "ev-1",
        tipo: "proyecto-creado",
        titulo: "Proyecto creado",
        detalle: "Rediseño web editorial",
        fecha: atras(24, 10, 0),
        proyectoId: "proyecto-editorial",
        clienteId: "cliente-alba",
      },
      {
        id: "ev-2",
        tipo: "cliente-invitado",
        titulo: "Cliente invitado",
        detalle: "Valentina Ríos · Editorial Alba",
        fecha: atras(24, 10, 5),
        proyectoId: "proyecto-editorial",
        clienteId: "cliente-alba",
      },
      {
        id: "ev-3",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Propuesta de identidad visual · v1",
        fecha: atras(7, 10, 0),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-identidad",
        versionNumero: 1,
      },
      {
        id: "ev-4",
        tipo: "cambios",
        titulo: "Cambios solicitados",
        detalle: "Propuesta de identidad visual · v1",
        fecha: atras(6, 15, 30),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-identidad",
        versionNumero: 1,
      },
      {
        id: "ev-5",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Diseño de la home · v1",
        fecha: atras(5, 11, 0),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-home",
        versionNumero: 1,
      },
      {
        id: "ev-6",
        tipo: "aprobacion",
        titulo: "Aprobación registrada",
        detalle: "Diseño de la home · v1",
        fecha: atras(4, 16, 10),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-home",
        versionNumero: 1,
      },
      {
        id: "ev-7",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Sección de artículos · v1",
        fecha: atras(3, 14, 0),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-articulos",
        versionNumero: 1,
      },
      {
        id: "ev-8",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Sistema de logotipo · v1",
        fecha: atras(8, 12, 0),
        proyectoId: "proyecto-bruma",
        entregableId: "entrega-logotipo",
        versionNumero: 1,
      },
      {
        id: "ev-9",
        tipo: "aprobacion",
        titulo: "Aprobación registrada",
        detalle: "Sistema de logotipo · v1",
        fecha: atras(6, 10, 45),
        proyectoId: "proyecto-bruma",
        entregableId: "entrega-logotipo",
        versionNumero: 1,
      },
      {
        id: "ev-10",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Landing principal · v1",
        fecha: atras(2, 11, 40),
        proyectoId: "proyecto-nebula",
        entregableId: "entrega-landing",
        versionNumero: 1,
      },
      {
        id: "ev-11",
        tipo: "entrega-creada",
        titulo: "Borrador guardado",
        detalle: "Papelería y tarjetas",
        fecha: atras(1, 16, 0),
        proyectoId: "proyecto-bruma",
        entregableId: "entrega-papeleria",
      },
      {
        id: "ev-12",
        tipo: "version-publicada",
        titulo: "Versión publicada",
        detalle: "Propuesta de identidad visual · v2",
        fecha: atras(0, 9, 20),
        proyectoId: "proyecto-editorial",
        entregableId: "entrega-identidad",
        versionNumero: 2,
      },
    ],
  };
}

export function configuracionInicial(): Configuracion {
  return {
    nombreEspacio: "Jurne Studio",
    nombrePerfil: "Julián Aguirre",
    emailPerfil: "julian@jurne.studio",
    clientePortalId: "cliente-alba",
  };
}

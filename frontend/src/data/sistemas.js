import { GraduationCap, Building2, School } from 'lucide-react';

/**
 * Catálogo de sistemas. Misma información que HomeController::SISTEMAS en PHP.
 * TODO(backend): servirlo desde la tabla `producto` / `detalle_producto`.
 */
export const SISTEMAS = [
  {
    slug: 'capacitacion',
    titulo: 'Sistema de capacitación multiempresarial',
    corto: 'Capacitación multiempresarial',
    resumen: 'Cursos, avance y reportes por empresa desde un mismo sistema.',
    descripcion:
      'Plataforma para que varias empresas gestionen la capacitación de su personal desde un mismo sistema, con cursos, seguimiento de avance y reportes por empresa.',
    caracteristicas: [
      'Administración de cursos y materiales por empresa.',
      'Seguimiento del avance y calificaciones de cada participante.',
      'Acceso desde cualquier navegador web.',
    ],
    icono: GraduationCap,
    categoria: 'Recursos humanos',
    destacado: true,
  },
  {
    slug: 'inmuebles',
    titulo: 'Sistema de venta de inmuebles',
    corto: 'Venta de inmuebles',
    resumen: 'Propiedades, clientes, citas y documentos de cada operación en un solo lugar.',
    descripcion:
      'Sistema para publicar, dar seguimiento y cerrar operaciones de venta de propiedades, centralizando clientes, citas y documentos.',
    caracteristicas: [
      'Catálogo de propiedades con búsqueda y filtros.',
      'Registro de clientes, citas y seguimiento de prospectos.',
      'Control de documentos y estatus de cada operación.',
    ],
    icono: Building2,
    categoria: 'Bienes raíces',
  },
  {
    slug: 'escolar',
    titulo: 'Sistema de control escolar',
    corto: 'Control escolar',
    resumen: 'Alumnos, grupos, calificaciones y pagos de tu institución.',
    descripcion:
      'Sistema para administrar alumnos, grupos, calificaciones y pagos de una institución educativa.',
    caracteristicas: [
      'Gestión de alumnos, grupos y horarios.',
      'Captura de calificaciones y boletas.',
      'Consulta en línea para alumnos y padres de familia.',
    ],
    icono: School,
    categoria: 'Educación',
  },
];

export const buscarSistema = (slug) => SISTEMAS.find((s) => s.slug === slug);

import { z } from 'zod';

// Definimos el "Molde" o Reglas de validación
export const empleadoSchema = z.object({
    nombre: z.string()
        .min(3, "El nombre debe tener al menos 3 letras")
        .max(50, "El nombre es muy largo"),
    
    cargo: z.string()
        .min(2, "El cargo es requerido"),

    salario: z.number().positive("El salario debe ser positivo (mayor a 0)"), // Adiós al if(salario < 0)

    anio_ingreso: z.number()
        .int("El año debe ser un número entero")
        .min(1900, "El año es muy antiguo")
        .max(2050, "El año no es válido")
});
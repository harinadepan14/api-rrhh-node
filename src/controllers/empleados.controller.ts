import {Request, Response} from 'express';
import {pool} from '../db';
import { empleadoSchema } from '../schemas/empleado.schema';



export const verListaPersonal = async (req: Request, res: Response) => {

    try{
        const [rows] = await pool.query('SELECT * FROM empleados');
        res.json(rows);
    } catch(error){
        res.status(500).json({error: "Error al conectar con la base de datos."});
    };

};

export const consultaIndividual = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);

    try{
        const [row]: any = await pool.query('SELECT * FROM empleados WHERE id = ?',[id]);

        if(row.length <= 0){
            return res.status(404).json({error: "Empleado no encontrado."});   
        };

        res.json(row[0]);
    }catch(error){
        res.status(500).json({
            error: "Error al conectar a la base de datos."
        });
    }
};


export const registrarContrataciones = async (req:Request,res:Response) => {
    const resultados = empleadoSchema.safeParse(req.body);

    if(!resultados.success){
        return res.status(400).json({
            error: "Datos invalidos",
            detalles: resultados.error.format()
        });
    };

    const datos = resultados.data; 

    try{

        const [resultado]: any = await pool.query(
            'INSERT INTO empleados (nombre, cargo, salario, anio_ingreso) VALUES(?,?,?,?)',
            [datos.nombre,datos.cargo,datos.salario,datos.anio_ingreso]);

            res.json({ 
                mensaje: "empleado guardado en MySQL",
                id: resultado.insertId,
                empleado: datos
             });
    }catch(error){
        res.status(500).json({error: "No se pudo guardar el registro."});
    }

};


export const despedirGente = async (req:Request, res:Response) =>{
    const id = parseInt(req.params.id as string);
    try{
        const [resultado]: any = await pool.query('DELETE FROM empleados WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows <= 0){
            res.status(404).json({error:"empleado no encontrado."});
            return;
        }

        res.json({mensaje:"empleado eliminado de la base de datos."});
    }catch(error){
        res.status(500).json({error:"No se pudo eliminar de la base de datos."});
    }

};


export const aumentarSueldo = async (req:Request,res:Response) => {
    const id = parseInt(req.params.id as string);
    const datos = req.body;
    try{
        const [resultado]: any = await pool.query('UPDATE empleados SET nombre = ?, cargo = ?, salario = ?, anio_ingreso = ? WHERE id = ? ',
            [datos.nombre,datos.cargo, datos.salario,datos.anio_ingreso, id]
        );

        if (resultado.affectedRows <= 0){
            res.status(404).json({error: "empleado no encontrado para actualizar"});
            return;
        }

        res.json({mensaje:"empleado actualizado correctamente."});
    }catch(error){
        res.status(500).json({error: "No se pudo actualizar."});
    }

};
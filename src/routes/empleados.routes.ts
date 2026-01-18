import {Router} from 'express';

import {verListaPersonal,registrarContrataciones,despedirGente, aumentarSueldo, consultaIndividual} from '../controllers/empleados.controller';

const router = Router();

router.get('/',verListaPersonal);
router.post('/',registrarContrataciones);
router.delete('/:id',despedirGente);
router.put('/:id',aumentarSueldo);
router.get('/:id',consultaIndividual);

export default router;
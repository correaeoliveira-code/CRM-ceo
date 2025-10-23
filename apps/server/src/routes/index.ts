import { Router } from 'express';
import { router as auth } from './modules/auth';
import { router as dashboard } from './modules/dashboard';
import { router as leads } from './modules/leads';
import { router as contacts } from './modules/contacts';
import { router as kanban } from './modules/kanban';
import { router as search } from './modules/search';
import { router as finance } from './modules/finance';
import { router as whatsapp } from './modules/whatsapp';

export const router = Router();

router.use('/auth', auth);
router.use('/dashboard', dashboard);
router.use('/leads', leads);
router.use('/contacts', contacts);
router.use('/kanban', kanban);
router.use('/search', search);
router.use('/finance', finance);
router.use('/whatsapp', whatsapp);

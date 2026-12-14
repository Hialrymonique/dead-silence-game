import { Router } from 'express'
import { listCases, getCase } from '../controllers/caseController.js'
import { listSuspects } from '../controllers/suspectController.js'
import { listClues } from '../controllers/clueController.js'
const router = Router()
router.get('/', listCases)
router.get('/:id', getCase)
router.get('/:caseId/suspects', listSuspects)
router.get('/:caseId/clues', listClues)
export default router

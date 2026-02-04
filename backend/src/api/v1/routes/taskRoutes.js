const express = require('express');
const router = express.Router();
const auth = require('../../../../src/middlewares/authMiddlware');
const role = require('../../../../src/middlewares/roleMiddleware');
const { createTask, getTasks, updateTask, deleteTask } = require('../../../controllers/taskController');
const {taskSchema,validate}=require('../../../api/utils/taskValidator')

router.use(auth);

router.post('/', validate(taskSchema), createTask);
router.get('/', getTasks);   
router.put('/:id', validate(taskSchema.partial()), updateTask);
router.delete('/:id', role(['admin']), deleteTask); 

module.exports = router;
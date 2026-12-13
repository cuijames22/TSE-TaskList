/**
 * Task route requests.
 */

import express from "express";
import * as TaskController from "src/controllers/task";
import * as TaskValidator from "src/validators/task";

const router = express.Router();

router.get("/:id", TaskController.getTask);
router.put("/:id", TaskValidator.updateTask, TaskController.updateTask);
router.post("/", TaskValidator.createTask, TaskController.createTask);
router.delete("/:id", TaskController.removeTask);

export default router;

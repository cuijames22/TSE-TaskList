/**
 * Task route requests.
 */

import express from "express";
import * as TaskController from "src/controllers/task";
import * as TaskValidator from "src/validators/task";

const router = express.Router();

router
  .route("/:id")
  .get(TaskController.getTask)
  .put(TaskValidator.updateTask, TaskController.updateTask);

router.post("/", TaskValidator.createTask, TaskController.createTask);
router.delete("/:id", TaskController.removeTask);

export default router;

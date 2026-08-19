// container.template.ts

import { CategoryController } from "./features/category/category.controller";
import CategoryMiddleware from "./features/category/category.middleware";
import { CategoryRepository } from "./features/category/category.repository";
import { CategoryService } from "./features/category/category.service";
import { TaskController } from "./features/task/task.controller";
import TaskMiddleware from "./features/task/task.middleware";
import { TaskRepository } from "./features/task/task.repository";
import { TaskService } from "./features/task/task.service";
import JwtService from "./shared/jwt/jwt.service";

export const jwtService = new JwtService();

const categoryRepository = new CategoryRepository();
const categoryService = new CategoryService(categoryRepository);

const taskRepository = new TaskRepository()
const taskService = new TaskService(taskRepository)

export const taskMiddleware = new TaskMiddleware();
export const taskController = new TaskController(taskService)

export const categoryMiddleware = new CategoryMiddleware();
export const categoryController = new CategoryController(categoryService);
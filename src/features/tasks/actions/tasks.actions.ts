'use server';

import { authActionClient } from '@/core/actions/safe-action';
import {
  createTaskSchema,
  updateTaskStatusSchema,
  deleteTaskSchema,
} from '../model/tasks.schema';
import { TasksRepository } from '../repositories/tasks.repository';
import { revalidatePath } from 'next/cache';

const TASKS_PATH = '/dashboard/tasks';

export const createTaskAction = authActionClient
  .schema(createTaskSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await TasksRepository.createTask({
      userId: user.id,
      title: parsedInput.title,
      description: parsedInput.description,
      dueDate: parsedInput.dueDate ? new Date(parsedInput.dueDate) : undefined,
      courseId: parsedInput.courseId,
    });
    revalidatePath(TASKS_PATH);
    return { success: true };
  });

export const updateTaskStatusAction = authActionClient
  .schema(updateTaskStatusSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await TasksRepository.updateTaskStatus(parsedInput.id, user.id, parsedInput.status);
    revalidatePath(TASKS_PATH);
    return { success: true };
  });

export const deleteTaskAction = authActionClient
  .schema(deleteTaskSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await TasksRepository.deleteTask(parsedInput.id, user.id);
    revalidatePath(TASKS_PATH);
    return { success: true };
  });

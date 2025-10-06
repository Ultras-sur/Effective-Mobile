import { z } from 'zod';

export const userRegistrationSchema = z.object({
  email: z.email("Email is not valid").toLowerCase(),
  firstName: z.string(),
  lastName: z.string(),
  patronymic: z.string(),
  date_of_birth: z.string(),
  password: z.string().min(3),
});

export const userLoginSchema = z.object({
  email: z.email("Email is not valid").toLowerCase(),
  password: z.string().min(3),
});

export const userIdSchema = z.object({
  id: z.uuidv4("Id must be uuidv4 format")
})
import { z } from 'zod'

/** Почта: обязательна и должна быть валидным адресом. */
export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Укажите электронную почту')
  .email('Некорректный адрес электронной почты')

/** Пароль: любые символы, 6–72 символа (72 — ограничение bcrypt на бэкенде). */
export const passwordSchema = z
  .string()
  .min(1, 'Укажите пароль')
  .min(6, 'Пароль должен содержать минимум 6 символов')
  .max(72, 'Пароль должен содержать не более 72 символов')

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export const registerSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Повторите пароль'),
    personalData: z.boolean().refine((value) => value === true, {
      message: 'Подтвердите согласие на обработку персональных данных',
    }),
    offerAgreement: z.boolean().refine((value) => value === true, {
      message: 'Примите оферту и соглашение о конфиденциальности',
    }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

/** Демо-доступ: email. */
export const trialSchema = z.object({
  email: z
    .string({ required_error: 'Введите email' })
    .trim()
    .min(1, 'Укажите электронную почту')
    .email('Некорректный адрес электронной почты'),
})

/** Вход по коду доступа: код. */
export const demoLoginSchema = z.object({
  code: z
    .string({ required_error: 'Введите код доступа' })
    .min(1, 'Введите код доступа'),
})

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
export type TrialFormValues = z.infer<typeof trialSchema>
export type DemoLoginFormValues = z.infer<typeof demoLoginSchema>

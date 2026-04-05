// 공통 Zod 유효성 검사 스키마

import { z } from 'zod'

// 로그인 스키마
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, '이메일을 입력해주세요')
    .email('유효한 이메일 형식이 아닙니다'),
  password: z
    .string()
    .min(1, '비밀번호를 입력해주세요')
    .min(6, '비밀번호는 6자 이상이어야 합니다'),
})

export type LoginInput = z.infer<typeof loginSchema>

// 회원가입 스키마
export const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, '이메일을 입력해주세요')
      .email('유효한 이메일 형식이 아닙니다'),
    password: z
      .string()
      .min(1, '비밀번호를 입력해주세요')
      .min(6, '비밀번호는 6자 이상이어야 합니다'),
    confirmPassword: z
      .string()
      .min(1, '비밀번호 확인을 입력해주세요'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  })

export type RegisterInput = z.infer<typeof registerSchema>

// 프로필 스키마
export const profileSchema = z.object({
  name: z
    .string()
    .min(1, '이름을 입력해주세요')
    .min(2, '이름은 2자 이상이어야 합니다')
    .max(50, '이름은 50자 이하여야 합니다'),
  email: z
    .string()
    .min(1, '이메일을 입력해주세요')
    .email('유효한 이메일 형식이 아닙니다'),
  bio: z
    .string()
    .max(160, '자기소개는 160자 이하여야 합니다')
    .optional()
    .or(z.literal('')),
})

export type ProfileInput = z.infer<typeof profileSchema>

// 비밀번호 변경 스키마
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, '현재 비밀번호를 입력해주세요'),
    newPassword: z
      .string()
      .min(1, '새 비밀번호를 입력해주세요')
      .min(6, '새 비밀번호는 6자 이상이어야 합니다'),
    confirmPassword: z
      .string()
      .min(1, '비밀번호 확인을 입력해주세요'),
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: '새 비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  })

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>

// 알림 설정 스키마
export const notificationSchema = z.object({
  emailNotifications: z.boolean().default(true),
  pushNotifications: z.boolean().default(false),
  smsNotifications: z.boolean().default(false),
  weeklyDigest: z.boolean().default(true),
  promotionalEmails: z.boolean().default(false),
})

export type NotificationSettings = z.infer<typeof notificationSchema>

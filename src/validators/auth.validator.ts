import { z } from 'zod';

export const registerSchema = z.object({
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be less than 100 characters')
        .trim(),
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .max(100, 'Password must be less than 100 characters'),
    // Admin TIDAK boleh dari registrasi publik (celah eskalasi privilese —
    // cukup POST role=admin utk akun admin penuh). Admin dibuat via seed/DB.
    role: z.enum(['student', 'lecturer']).default('student'),
});

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

export const directPasswordResetSchema = z.object({
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    newPassword: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .max(100, 'Password must be less than 100 characters'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

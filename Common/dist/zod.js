import zod from 'zod';
export const signupInput = zod.object({
    username: zod.string().email(),
    password: zod.string().min(6, "Enter minimum 6 characters"),
    name: zod.string().optional()
});
export const signinInput = zod.object({
    username: zod.string().email(),
    password: zod.string().min(6)
});
export const createpost = zod.object({
    title: zod.string(),
    content: zod.string()
});
export const updatepost = zod.object({
    title: zod.string(),
    content: zod.string(),
    id: zod.number()
});
//# sourceMappingURL=zod.js.map
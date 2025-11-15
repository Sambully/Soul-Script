import zod from 'zod';
export declare const signupInput: zod.ZodObject<{
    username: zod.ZodString;
    password: zod.ZodString;
    name: zod.ZodOptional<zod.ZodString>;
}, zod.z.core.$strip>;
export type SignupInput = zod.infer<typeof signupInput>;
export declare const signinInput: zod.ZodObject<{
    username: zod.ZodString;
    password: zod.ZodString;
}, zod.z.core.$strip>;
export type SigninInput = zod.infer<typeof signinInput>;
export declare const createpost: zod.ZodObject<{
    title: zod.ZodString;
    content: zod.ZodString;
}, zod.z.core.$strip>;
export type Createpost = zod.infer<typeof createpost>;
export declare const updatepost: zod.ZodObject<{
    title: zod.ZodString;
    content: zod.ZodString;
    id: zod.ZodNumber;
}, zod.z.core.$strip>;
export type Updatepost = zod.infer<typeof updatepost>;
//# sourceMappingURL=zod.d.ts.map
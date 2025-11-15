import zod from 'zod'
export const signupInput = zod.object({
    username : zod.string().email(),
    password : zod.string().min(6 , "Enter minimum 6 characters"),
    name : zod.string().optional()
})

export type SignupInput = zod.infer<typeof signupInput>;

export const signinInput = zod.object({
    username : zod.string().email(),
    password : zod.string().min(6)
})
export type SigninInput = zod.infer<typeof signinInput>;

export const createpost = zod.object({
    title : zod.string() ,
    content : zod.string()
})

export type Createpost = zod.infer<typeof createpost>;

export const updatepost = zod.object({
    title : zod.string(),
    content : zod.string(),
    id : zod.number()
})
export type Updatepost = zod.infer<typeof updatepost> ;

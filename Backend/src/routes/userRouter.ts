import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import {sign } from 'hono/jwt'
import {signupInput , signinInput} from "../../../Common/src/zod";


export const userrouter = new Hono<{
  Bindings : {
    DATABASE_URL : string,
    JWT_TOKEN : string
  }
}>()
userrouter.post('/signup' ,async (c)=>{
  const prisma = new PrismaClient({
    datasourceUrl : c.env.DATABASE_URL,
  }).$extends(withAccelerate());

  const body = await c.req.json();
  const {success} = signupInput.safeParse(body);
  if(!success) {
    return c.json({
      msg : "Wrong input"
    })
  }
  try{
    const user = await prisma.user.create({
      data : {
        username : body.username,
        name : body.name ,
        password : body.password
      }
    }) 
    const jwt = await sign({id:user.id} , c.env.JWT_TOKEN);
    return c.json({jwt});
  }catch(err){
    return c.json({
    msg: "Signup failed. See error details.",
    error: (err as Error).message,
    fullError: err 
  })
  }

})

userrouter.post('/signin', async (c)=>{
  const prisma = new PrismaClient({
    datasourceUrl : c.env.DATABASE_URL
  }).$extends(withAccelerate());
  const body =await c.req.json();
  const {success} = signinInput.safeParse(body);
  if(!success){
    return c.json({msg : "wrong inputs"})
  }
  try{
    const user = await prisma.user.findFirst({
      where:{
        username : body.username,
      }
    })
    if(!user){
      return c.json({
        msg : "User not found"
      })
    }
    if(user.password != body.password ){
      return c.text("password incorrect")
    }
    const jwt = await sign({id:user.id},c.env.JWT_TOKEN);
    return c.json({jwt});
  }catch(err){
    return c.json({
      msg : "Error"
    });
  }

})
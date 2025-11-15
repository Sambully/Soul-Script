import { Hono } from 'hono'
import { userrouter } from './routes/userRouter';
import { blogRouter } from './routes/blogRouter';
import { cors } from 'hono/cors'

const app = new Hono<{
  Bindings: {
    DATABASE_URL: string;
    JWT_TOKEN: string;
  }
}>();
app.use('/*', cors())
app.route("/api/v1/user", userrouter);
app.route("/api/v1/blog", blogRouter);

export default app
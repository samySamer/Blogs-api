import AuthRouter from "./Modules/Auth/Auth.controller.js";
import userRouter from "./Modules/users/users.controller.js";
import BlogRouter from "./Modules/Blogs/Blogs.controller.js";

const bootstrap = function (app, express) {
  app.use(express.json());
  app.use("/auth", AuthRouter);
  app.use("/user", userRouter);
  app.use("/blog", BlogRouter);
  app.use((req, res) => {
    return res.status(404).json({ success: false, message: "NOT FOUND!" });
  });
};

export default bootstrap;

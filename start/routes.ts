/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/
const RegisterController = () =>
  import("#controllers/auth/register_controller");
const LogoutController = () => import("#controllers/auth/logout_controller");
const LoginController = () => import("#controllers/auth/login_controller");
const ForgotPasswordsController = () =>
  import("#controllers/auth/forgot_passwords_controller");
import { middleware } from "#start/kernel";
import router from "@adonisjs/core/services/router";

const PostsController = () => import("#controllers/posts_controller");
const DashboardController = () => import("#controllers/dashboard_controller");
const FavoritesController = () => import("#controllers/favorites_controller");
const ProfileController = () => import("#controllers/profile_controller");

router.on("/").renderInertia("home").use(middleware.silentAuth()).as("home");

router
  .get("/register", [RegisterController, "render"])
  .as("register.render")
  .use(middleware.guest());
router
  .post("/register", [RegisterController, "store"])
  .as("register.store")
  .use(middleware.guest());
router
  .post("/logout", [LogoutController, "handle"])
  .as("logout")
  .use(middleware.auth());
router
  .get("/login", [LoginController, "render"])
  .as("login.render")
  .use(middleware.guest());
router
  .post("/login", [LoginController, "store"])
  .as("login.store")
  .use(middleware.guest());
  router
    .group(() => {
      router.get("/", [ForgotPasswordsController, "index"]).as("index");
      router.post("/", [ForgotPasswordsController, "send"]).as("send");
      router
        .get("/reset/:value", [ForgotPasswordsController, "reset"])
        .as("reset");
      router.post("/reset", [ForgotPasswordsController, "update"]).as("update");
    })
    .prefix("/forgot-password")
    .as("forgot_password")
    .use(middleware.guest());

router.post("posts", [PostsController, "store"]).use(middleware.auth());
router.get("posts", [PostsController, "index"]).use(middleware.silentAuth());
router.get("posts/create", [PostsController, "create"]).use(middleware.auth());
router.get("posts/:id", [PostsController, "show"]).use(middleware.silentAuth());
router.get("/profiles", [ProfileController, "render"]).use(middleware.auth());
router
  .delete("/profiles", [ProfileController, "delete"])
  .use(middleware.auth());
router.put("/profiles", [ProfileController, "update"]).use(middleware.auth());
router
  .get("/my-posts", [DashboardController, "myPosts"])
  .use(middleware.auth());
router
  .post("/favorites/:postId/toggle", [FavoritesController, "toggle"])
  .use(middleware.auth());

import User from "#models/user";
import { loginValidator } from "#validators/auth";
import type { HttpContext } from "@adonisjs/core/http";
import limiter from "@adonisjs/limiter/services/main";

export default class LoginController {
  async render({ inertia }: HttpContext) {
    return inertia.render("auth/login");
  }

  async store({ auth, request, response, session }: HttpContext) {
    const data = await request.validateUsing(loginValidator);

    const limit = limiter.use({
      requests: 3,
      duration: "3 hours",
      blockDuration: "24 hours",
    });

    const key = `login_${request.ip()}_${data.email}`;

    const [error, user] = await limit.penalize(key, () => {
      return User.verifyCredentials(data.email, data.password);
    });

    if (error) {
      session.flashAll();
      session.flashErrors({
        E_TOO_MANY_REQUESTS: "Too many login attempts, please try again later.",
      });
      return response.redirect().back();
    }

    if (!user) {
      return response.redirect().back();
    }

    await auth.use("web").login(user);

    return response.redirect().toRoute("home");
  }
}

import type { HttpContext } from "@adonisjs/core/http";

export default class LogoutController {
  async handle({ auth, response, session }: HttpContext) {
    await auth.use("web").logout();

    session.flash("success", "Cya next time");

    return response.redirect().toRoute("login.render");
  }
}

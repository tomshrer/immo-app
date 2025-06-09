import User from "#models/user";
import { registerValidator } from "#validators/auth";
import type { HttpContext } from "@adonisjs/core/http";

export default class RegisterController {
  async render({ inertia }: HttpContext) {
    return inertia.render("auth/register");
  }

  async store({ auth, request, response, session }: HttpContext) {
    const data = await request.validateUsing(registerValidator);

    console.log(data);

    const user = await User.create(data);

    await auth.use("web").login(user);

    session.flash("success", "Welcome to PlotMyCourse");

    return response.redirect().toPath("/");
  }
}

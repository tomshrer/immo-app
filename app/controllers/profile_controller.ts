import type { HttpContext } from "@adonisjs/core/http";

export default class ProfileController {
  render({ inertia }: HttpContext) {
    return inertia.render("profiles");
  }

  async update({ auth, request, response }: HttpContext) {
    const user = await auth.authenticate();

    const firstName = request.input("firstName");
    const lastName = request.input("lastName");

    user.firstName = firstName;
    user.lastName = lastName;

    await user.save();

    return response.redirect().back();
  }

  async delete({ auth, response }: HttpContext) {
    const user = auth.user;
    if (!user) {
      return response.unauthorized();
    }

    await user.delete();

    return response.redirect("/");
  }
}

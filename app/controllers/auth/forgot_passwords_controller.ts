import User from "#models/user";
import {
  passwordResetSendValidator,
  passwordResetValidator,
} from "#validators/auth";
import type { HttpContext } from "@adonisjs/core/http";
import string from "@adonisjs/core/helpers/string";
import encryption from "@adonisjs/core/services/encryption";
import { DateTime } from "luxon";
import router from "@adonisjs/core/services/router";
import env from "#start/env";
import mail from "@adonisjs/mail/services/main";
import PasswordResetToken from "#models/password_reset_token";
import { Exception } from "@adonisjs/core/exceptions";
import limiter from "@adonisjs/limiter/services/main";

export default class ForgotPasswordsController {
  #sentSessionKey = "FORGOT_PASSWORD_SENT";

  async index({ inertia, session }: HttpContext) {
    const isSent = session.flashMessages.has(this.#sentSessionKey);

    return inertia.render("auth/forgot_password/index", { isSent });
  }

  async send({ request, response, session }: HttpContext) {
    const { email } = await request.validateUsing(passwordResetSendValidator);

    const user = await User.query().where({ email }).first();
    const value = string.generateRandom(32);
    const encryptedValue = encryption.encrypt(value);

    if (!user) return;

    await user
      .related("passwordResetTokens")
      .query()
      .where("expiresAt", ">=", DateTime.now().toSQL())
      .update({
        expiresAt: DateTime.now().toSQL(),
        updatedAt: DateTime.now().toSQL(),
      });
    await user.related("passwordResetTokens").create({
      value,
      expiresAt: DateTime.now().plus({ hour: 1 }),
    });

    const resetLink = router
      .builder()
      .prefixUrl(env.get("APP_URL"))
      .params({ value: encryptedValue })
      .make("forgot_password.reset");

    await mail.sendLater((message) => {
      message
        .subject("Reset Your PlotMyCourse Password")
        .to(user.email)
        .htmlView("emails/forgot_password", {
          user,
          resetLink,
        });
    });

    session.flash(this.#sentSessionKey, true);

    return response.redirect().back();
  }

  async reset({ inertia, params }: HttpContext) {
    const value = encryption.decrypt(params.value);
    const token = await PasswordResetToken.findBy({ value });
    const user = await token?.related("user").query().first();

    return inertia.render("auth/forgot_password/reset", {
      value: params.value,
      email: user?.email,
      isValid: token?.isValid,
    });
  }

  async update({ request, response, session, auth }: HttpContext) {
    const data = await request.validateUsing(passwordResetValidator);

    const value = encryption.decrypt(data.value);
    const token = await PasswordResetToken.findBy({ value });
    const user = await token?.related("user").query().first();

    if (!token?.isValid) {
      throw new Exception(
        "The password reset token provided is invalid or expired",
        {
          status: 403,
          code: "E_UNAUTHORIZED",
        },
      );
    }

    await user!.merge({ password: data.password }).save();
    await user!
      .related("passwordResetTokens")
      .query()
      .where("expiresAt", ">=", DateTime.now().toSQL())
      .update({
        expiresAt: DateTime.now().toSQL(),
        updatedAt: DateTime.now().toSQL(),
      });

    await auth.use("web").login(user!);

    const limit = limiter.use({
      requests: 3,
      duration: "3 hours",
      blockDuration: "24 hours",
    });

    session.flash("success", "Your password has been updated");

    return response.redirect().toPath("/");
  }
}

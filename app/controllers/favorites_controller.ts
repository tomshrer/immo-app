import Favorite from "#models/favorite";
import type { HttpContext } from "@adonisjs/core/http";

export default class FavoritesController {
  async toggle({ response, params, auth }: HttpContext) {
    const { postId } = params;
    const userId = auth.user!.id;

    if (postId == userId) {
      return response.redirect().back();
    }

    const favorite = await Favorite.query().where({ postId, userId }).first();

    if (favorite) {
      await favorite.delete();
    } else {
      await Favorite.create({ postId, userId });
    }

    return response.redirect().back();
  }
}

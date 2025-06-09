import Favorite from "#models/favorite";
import Post from "#models/post";
import { createPostValidator, postPaginateValidator } from "#validators/post";
import { cuid } from "@adonisjs/core/helpers";
import type { HttpContext } from "@adonisjs/core/http";
import app from "@adonisjs/core/services/app";
import vine from "@vinejs/vine";

export default class PostsController {
  public async index({ inertia, request }: HttpContext) {
    const { page, perPage } = await request.validateUsing(
      postPaginateValidator,
    );
    const posts = await Post.query().paginate(page ?? 1, perPage ?? 5);

    return inertia.render("posts/index", {
      posts: inertia.merge(() => posts.toJSON().data),
      postsMeta: posts.getMeta(),
    });
  }

  async create({ inertia }: HttpContext) {
    return inertia.render("posts/create");
  }

  async store({ auth, request, response }: HttpContext) {
    const user = auth.user!;
    const payload = await request.validateUsing(createPostValidator);

    const avatar = payload.avatar;

    await avatar.move(app.makePath("storage/avatars"), {
      name: `${cuid()}.${avatar.extname}`,
    });

    const { title, city } = payload;

    await Post.create({
      title,
      city,
      userId: user.id,
      avatarUrl: `/avatars/${avatar.fileName}`,
    });

    return response.redirect().toPath("/posts");
  }

  async show({ auth, inertia, params }: HttpContext) {
    const post = await Post.findOrFail(params.id);
    await post.load("user");

    let isFavorited = false;

    if (auth.user) {
      const userId = auth.user.id;
      const favorite = await Favorite.query()
        .where("user_id", userId)
        .andWhere("post_id", post.id)
        .first();

      isFavorited = !!favorite;
    }

    return inertia.render("posts/show", {
      post: {
        ...post.serialize(),
        is_favorited: isFavorited,
      },
    });
  }
}

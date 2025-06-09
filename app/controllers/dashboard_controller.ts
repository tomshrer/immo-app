import Post from "#models/post";
import type { HttpContext } from "@adonisjs/core/http";

export default class DashboardController {
  async myPosts({ auth, request, inertia }: HttpContext) {
    const user = auth.user!;

    const page = request.input("page", 1);

    const myPosts = await Post.query()
      .where("user_id", user.id)
      .orderBy("created_at", "desc")
      .paginate(page, 10);
    await user.load("favorites");
    const favoritePosts = user.favorites;

    myPosts.baseUrl("/my-posts");

    return inertia.render("my-posts", { myPosts, favoritePosts });
  }
}

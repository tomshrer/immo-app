import { router } from "@inertiajs/react";

export default function PostShow({ post }: any) {
  const toggleFavorite = () => {
    router.post(
      `/favorites/${post.id}/toggle`,
      {},
      {
        preserveScroll: true,
      },
    );
  };

  return (
    <div className="p-4">
      <div className="mx-auto w-full max-w-2xl">
        <button
          onClick={() => window.history.back()}
          className="mb-4 inline-block text-sm text-indigo-600 hover:underline"
        >
          ← Retour aux annonces
        </button>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
          {post.avatarUrl && (
            <img
              src={`/storage/${post.avatarUrl}`}
              alt={post.title}
              className="h-64 w-full object-cover"
            />
          )}

          <div className="p-6">
            <div className="mb-4 flex items-start justify-between">
              <h1 className="text-2xl font-semibold text-gray-900">
                {post.title}
              </h1>
              <button
                onClick={toggleFavorite}
                className="text-2xl transition focus:outline-none"
                title="Ajouter aux favoris"
              >
                {post.is_favorited ? "💖" : "🤍"}
              </button>
            </div>

            <p className="mb-2 text-lg text-gray-700">{post.price} €</p>

            <p className="mb-6 leading-relaxed text-gray-700">
              {post.contents}
            </p>

            <p className="text-sm text-gray-400">
              Publié le : {new Date(post.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

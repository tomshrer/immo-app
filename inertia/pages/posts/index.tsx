import { WhenVisible } from "@inertiajs/react";

export default function IndexPage({ posts, postsMeta }) {
  const whenVisibleParams = {
    page: postsMeta.currentPage + 1,
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold">Available Posts</h1>

      <WhenVisible
        data="posts"
        params={whenVisibleParams}
        fallback={() => <div>Loading posts...</div>}
      >
        {posts.length > 0 ? (
          <ul className="space-y-6">
            {posts.map((post) => (
              <li
                key={post.id}
                className="border-b border-gray-300 pb-4 last:border-none"
              >
                <h2 className="text-xl font-semibold text-gray-800">
                  {post.title}
                </h2>
                <p className="text-gray-600">
                  <span className="font-medium">City:</span> {post.city}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Price:</span> €{post.price}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500">No posts available.</p>
        )}
      </WhenVisible>
    </div>
  );
}

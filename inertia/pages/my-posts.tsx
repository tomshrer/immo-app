import { Link, usePage } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LayoutAccount } from "~/components/LayoutAccount";

export default function MyPosts() {
  const { myPosts } = usePage<any>().props;

  const show = myPosts.meta?.currentPage * myPosts.meta?.perPage || 0;

  return (
    <LayoutAccount>
      <div className="p-6">
        <h1 className="mb-6 text-3xl font-bold">Mes annonces immobilières</h1>

        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Mes annonces</h2>
          {myPosts.length === 0 ? (
            <p className="text-gray-500">Aucune annonce créée.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {myPosts.data?.map((post: any) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>

        <div className="my-6 flex items-center justify-between">
          <div className="flex space-x-4">
            {myPosts.meta?.previousPageUrl ? (
              <Link href={myPosts.meta.previousPageUrl}>
                <ChevronLeft />
              </Link>
            ) : (
              <span className="flex cursor-not-allowed items-center text-gray-400 select-none">
                <ChevronLeft />
              </span>
            )}
            {myPosts.meta?.nextPageUrl ? (
              <Link href={myPosts.meta.nextPageUrl}>
                <ChevronRight />
              </Link>
            ) : (
              <span className="flex cursor-not-allowed items-center text-gray-400 select-none">
                <ChevronRight />
              </span>
            )}
          </div>
          <div className="text-gray-700">
            Showing <span className="font-semibold">{show}</span> of{" "}
            <span className="font-semibold">{myPosts.meta?.total}</span> results
          </div>
        </div>
      </div>
    </LayoutAccount>
  );
}

function PostCard({ post }: { post: any }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border bg-white p-4 shadow transition hover:bg-gray-50">
      {post.avatarUrl ? (
        <img
          src={`/storage/${post.avatarUrl}`}
          alt={post.title}
          className="h-16 w-24 rounded-md object-cover"
        />
      ) : (
        <div className="flex h-16 w-24 items-center justify-center rounded-md bg-gray-100 text-sm text-gray-400">
          Pas d’image
        </div>
      )}
      <div>
        <p className="font-medium text-gray-800">{post.title}</p>
        <p className="text-sm text-gray-500">{post.price} €</p>
      </div>
    </div>
  );
}

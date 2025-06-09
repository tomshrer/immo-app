import { useForm } from "@inertiajs/react";

export default function CreatePost() {
  const { data, setData, post, reset } = useForm({
    title: "",
    city: "",
    avatar: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post("/posts", {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto mt-10 max-w-3xl rounded-lg bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-semibold text-gray-800">
          Créer une annonce
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-lg font-medium text-gray-700"
            >
              Titre
            </label>
            <input
              type="text"
              id="title"
              value={data.title}
              onChange={(e) => setData("title", e.target.value)}
              placeholder="Titre de votre annonce"
              className="mt-2 w-full rounded-md border border-gray-300 p-4 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contents"
              className="block text-lg font-medium text-gray-700"
            >
              Ville
            </label>
            <textarea
              id="contents"
              value={data.city}
              onChange={(e) => setData("city", e.target.value)}
              placeholder="Détaillez votre annonce"
              className="mt-2 w-full rounded-md border border-gray-300 p-4 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows={6}
            />
          </div>

          <div>
            <label
              htmlFor="avatar"
              className="block text-lg font-medium text-gray-700"
            >
              Ajouter une image
            </label>
            <input
              type="file"
              id="avatar"
              onChange={(e) => {
                const file = e.target.files ? e.target.files[0] : null;
                setData("avatar", file);
              }}
              className="mt-2 w-full rounded-md border border-gray-300 p-4 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 px-6 py-3 text-white transition duration-200 hover:bg-blue-700"
            >
              Publier l'annonce
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

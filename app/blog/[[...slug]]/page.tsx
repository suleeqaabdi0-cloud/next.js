type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;

  const path = slug ? slug.join("/") : "";

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-purple-600">
          Blog Page
        </h1>

        <p className="mt-4 text-gray-700">
          You visited: /{path}
        </p>
      </div>
    </div>
  );
}
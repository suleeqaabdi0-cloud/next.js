type Props = {
  params: Promise<{
    username: string;
  }>;
};

export default async function UserPage({ params }: Props) {
  const { username } = await params;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-green-600">
          Welcome, {username}
        </h1>

        <p className="mt-3 text-gray-600">
          Welcome to your profile page.
        </p>
      </div>
    </div>
  );
}
import { notFound } from "next/navigation";

async function getUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: 'no-store',
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
}

const UserPage = async ({ params }) => {
  const {id} = await params;
  const user = await getUser(id);
  return (
    <p>{user.name}</p>
  );
};

export default UserPage;

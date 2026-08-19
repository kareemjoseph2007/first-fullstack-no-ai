
import Navbar from "../components/navbar";
import  LogoutButton  from "./logoutbutton";
import { getNotes } from "../actions/notes";

export default async function DashboardPage() {
  const posts =  await getNotes();

  return (
    <>
    <Navbar />
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
      <p className="text-lg">Welcome to the dashboard!</p>
      <LogoutButton  />
      <div>  {posts.map(post => (
        <div key={post.id}>{post.content}</div>
      ))} </div>
    </div>
    </>
  );
}
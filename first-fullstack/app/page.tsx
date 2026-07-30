
import { prisma } from "./utils/prisma";

export default async function Home() {
const notes = await prisma.posts.findMany({
  orderBy: { id: 'desc' },
  include: {
    user: { select: { name: true, email: true, id: true } },
  },
  take: 50,
});
  
 return (
  <div>
    {notes.map((note) => (
      <div key={note.id} className="border-b p-4">
        <p className="font-bold">{note.user.email}</p>
        <p>{note.content}</p>
      </div>
    ))}
  </div>
);
}

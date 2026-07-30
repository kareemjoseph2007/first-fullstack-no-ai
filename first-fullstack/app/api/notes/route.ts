
import { createNote, deleteNote, getNotes, updateNote } from "@/app/actions/notes";
import getCurrentUser from "@/app/utils/getcurrentuser";

export async function GET(request: Request) {
  const currentUser = await getCurrentUser();
if (!currentUser) {
    return new Response(JSON.stringify({ error: "User not authenticated" }), { status: 401 });
  }
  const notes = await getNotes();
  return new Response(JSON.stringify(notes), { status: 200 });
}

export async function POST(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return new Response(JSON.stringify({ error: "User not authenticated" }), { status: 401 });
  }
  const { content } = await request.json();
  const note = await createNote(null, content);
  return new Response(JSON.stringify(note), { status: 201 });
}

export async function DELETE(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return new Response(JSON.stringify({ error: "User not authenticated" }), { status: 401 });
  }
  const { id } = await request.json();
  const note = await deleteNote(id);
  return new Response(JSON.stringify(note), { status: 200 });
}

export async function PUT(request: Request) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return new Response(JSON.stringify({ error: "User not authenticated" }), { status: 401 });
  }
  const { id, content } = await request.json();
  const note = await updateNote(id, content);
  return new Response(JSON.stringify(note), { status: 200 });
}


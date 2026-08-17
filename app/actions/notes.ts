"use server";
import { prisma } from "@/app/utils/prisma";
import getCurrentUser from "@/app/utils/getcurrentuser";

type State = { id: string; content: string; userId: number } | null;
export async function getNotes() {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
        throw new Error("User not authenticated");
    }

    const notes = await prisma.posts.findMany({
        where: {
            userId: currentUser.userId,
        },
    });
    return notes;
}

export async function createNote(prevstate : State , content: string) : Promise<State> {
   
    const currentUser = await getCurrentUser();
    if (!currentUser) {
        throw new Error("User not authenticated");
    }

    const note = await prisma.posts.create({
       data: {
  content,
    user: {
    connect: { id: currentUser.userId },
    }
    }});
    return note;
}

export async function deleteNote(noteId: string) {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
        throw new Error("User not authenticated");
    }

    const note = await prisma.posts.delete({
        where: {
            id: noteId,
            userId: currentUser.userId,
        },
    });
    return note;
}

export async function updateNote(noteId: string, content: string) {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
        throw new Error("User not authenticated");
    }

    const note = await prisma.posts.update({
        where: {
            id: noteId,
            userId: currentUser.userId,
        },
        data: {
            content,
        },
    });
    return note;
}

export async function getNoteById(noteId: string) {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
        throw new Error("User not authenticated");
    }

    const note = await prisma.posts.findUnique({
        where: {
            id: noteId,
            userId: currentUser.userId,
        },
    });
    return note;
}
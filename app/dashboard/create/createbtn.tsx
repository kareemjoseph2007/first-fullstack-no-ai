"use client";

import { startTransition, useActionState } from "react";
import { createNote } from "../../actions/notes";
import { useState } from "react";

export default function CreateButton() {
  const [state, formAction, isPending] = useActionState(createNote, null);
  const [content , setContent] = useState("");

  return (
    <div>
    <input value = {content} onChange = {(e) => setContent(e.target.value)} placeholder="Enter note content" className="border border-gray-300 rounded-md p-2 mb-4" />
    
      <button onClick = {() => startTransition(() => formAction(content))}
        type="submit"
        className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
      >
        {isPending ? "Creating note..." : "Create Note"}
      </button>
      </div>
    
  );
}
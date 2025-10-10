import axios from "axios";
import type { NewNote, Note } from "../types/note";

interface NotesResponse {
  notes: Note[];
  totalPages: number;
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

export async function fetchNotes(
  page: number,
  query: string
): Promise<NotesResponse> {
  const res = await axios.get<NotesResponse>("/notes", {
    params: { page, query },
  }); //додати токен!!!
  return res.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const res = await axios.post<Note>("/notes", newNote);
  return res.data;
}

export async function deleteNote(noteId: string): Promise<Note> {
  const res = await axios.delete<Note>(`/notes/${noteId}`);
  return res.data;
}

import axios from "axios";
import type { Note } from "../types/note";

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

export async function fetchNotes(): Promise<Note> {
  const res = await axios.get<Note>("/notes");
  return res.data;
}

export async function createNote(): Promise {
  const res = await axios.post<>("/notes");
  return res;
}

export async function deleteNote<>(id: string): Promise {
  const res = await axios.delete<>(`/notes/${noteId}`);
  return res;
}

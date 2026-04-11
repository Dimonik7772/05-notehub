import axios from "axios";
import type { Note, NoteFormValues } from "../types/note";

axios.defaults.baseURL = "https://notehub-public.goit.study/api";
axios.defaults.headers.common["Authorization"] =
   `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`;
axios.defaults.headers.common["accept"] = "application/json";
axios.defaults.params = {
   perPage: 8,
};
interface ApiResponse {
   notes: Note[];
   totalPages: number;
}
export default async function fetchNotes(page: number = 1, search?: string) {
   const response = await axios.get<ApiResponse>("/notes", {
      params: {
         search,
         page,
      },
   });
   return response.data;
}
export const createNote = async (newNote: NoteFormValues) => {
   const response = await axios.post<Note>("/notes", newNote);
   return response.data;
};
export const deleteNote = async (noteId: string) => {
   const response = await axios.delete<Note>(`/notes/${noteId}`);
   return response.data;
};

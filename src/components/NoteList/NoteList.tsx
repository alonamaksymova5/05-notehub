import { fetchNotes } from "../../services/noteService";
import css from "./NoteList.module.css";
import { useQuery } from "@tanstack/react-query";

export default function NoteList() {
  const query = useQuery({ queryKey: ["notes"], queryFn: fetchNotes });

  <div>
    <ul className={css.list}>
      {notes.map((note) => (
        <li className={css.listItem}>
          <h2 className={css.title}>Note title</h2>
          <p className={css.content}>Note content</p>
          <div className={css.footer}>
            <span className={css.tag}>Note tag</span>
            <button className={css.button}>Delete</button>//сюди додати те що
            буде видаляти і зберігати стан
          </div>
        </li>
      ))}
    </ul>
  </div>;
}

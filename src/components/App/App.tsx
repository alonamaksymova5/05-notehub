import css from "./App.module.css";
import NoteList from "../NoteList/NoteList";

export default function App() {
  <div className={css.app}>
    <header className={css.toolbar}>
      {/* Компонент SearchBox */}
      {/* Пагінація */}
      <button className={css.button}>Create note +</button>
    </header>
    <NoteList />
  </div>;
}

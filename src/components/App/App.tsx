import css from "./App.module.css";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";

export default function App() {
  <div className={css.app}>
    <header className={css.toolbar}>
      {/* Компонент SearchBox */}
      <Pagination />
      <button className={css.button}>Create note +</button>
    </header>
    {notes > 0 && <NoteList />}
    <Modal>
      <NoteForm />
    </Modal>
  </div>;
}

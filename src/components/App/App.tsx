import { useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import SearchBox from "../SearchBox/SearchBox";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import { fetchNotes } from "../../services/noteService";
import css from "./App.module.css";

const PER_PAGE = 12;

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedNote, setSelectedNote] = useState();

  const debounced = useDebouncedCallback((search: string) => {
    setSearch(search.trim());
    setCurrentPage(1);
  }, 300);

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const { data, isSuccess } = useQuery({
    queryKey: ["notes", currentPage, search],
    queryFn: () => fetchNotes(currentPage, PER_PAGE, search),
    placeholderData: keepPreviousData,
    retry: false,
  });

  const notes = data?.notes || [];

  const totalPages = data?.totalPages ?? 0;

  // const openModal = (movie: Movie) => {
  //   setSelectedMovie(movie);
  // };

  const closeModal = () => {
    setSelectedNote();
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={debounced} />
        {totalPages > 1 && (
          <Pagination
            onPageChange={handlePageClick}
            totalPages={totalPages}
            currentPage={currentPage}
          />
        )}
        <button className={css.button}>Create note +</button>
      </header>
      {isSuccess && notes.length > 0 && <NoteList notes={notes} />}
      <Modal onClose={closeModal}>
        <NoteForm />
      </Modal>
    </div>
  );
}

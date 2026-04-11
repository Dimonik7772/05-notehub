import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import fetchNotes from "../../services/noteService";
import { NoteList } from "../NoteList/NoteList";
import css from "./App.module.css";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import Pagination from "../Pagination/Pagination";
import Loader from "../Loader/Loader";
import SearchBox from "../SearchBox/SearchBox";
function App() {
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [currentPage, setCurrentPage] = useState(1);
   const [inputTopic, setInputTopic] = useState("");

   const { data, isLoading, isError } = useQuery({
      queryKey: ["Notes", currentPage, inputTopic],
      queryFn: () => fetchNotes(currentPage, inputTopic),
      placeholderData: keepPreviousData,
   });
   const openModal = () => setIsModalOpen(true);
   const closeModal = () => setIsModalOpen(false);

   const changeValue = useDebouncedCallback((value: string) => {
      setInputTopic(value);
      setCurrentPage(1);
   }, 300);
   const totalPage: number = data?.totalPages ?? 0;
   return (
      <div className={css.app}>
         <header className={css.toolbar}>
            <SearchBox value={inputTopic} onChange={changeValue} />
            {data && data.notes.length < 1 && (
               <p className={css.text}>Nothing was found on your request</p>
            )}
            {isError && (
               <p className={css.text}>
                  Something went wrong,Please try again later
               </p>
            )}
            {isLoading ? (
               <Loader />
            ) : (
               data &&
               data.totalPages > 1 && (
                  <Pagination
                     pageCount={totalPage}
                     forcePage={currentPage}
                     onPageChange={setCurrentPage}
                  />
               )
            )}

            <button type="button" onClick={openModal} className={css.button}>
               Create
            </button>
         </header>
         {data && <NoteList notes={data.notes} />}
         {isModalOpen && (
            <Modal onClose={closeModal}>
               <NoteForm onClose={closeModal} />
            </Modal>
         )}
      </div>
   );
}

export default App;

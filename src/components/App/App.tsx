import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import fettchNotes from "../../services/noteService";
import { NoteList } from "../NoteList/NoteList";
import css from "./App.module.css";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import Pagination from "../Pagination/pagination";
import Loader from "../Loader/Loader";
import SearchBox from "../SearchBox/SearchBox";
function App() {
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [currentPage, setCurrentPage] = useState(1);
   const [inputTopic, setInputTopic] = useState("");

   const { data, isLoading, isError } = useQuery({
      queryKey: ["Notes", currentPage, inputTopic],
      queryFn: () => fettchNotes(currentPage, inputTopic),
      placeholderData: keepPreviousData,
   });
   const openModal = () => setIsModalOpen(true);
   const closeModal = () => setIsModalOpen(false);

   const changeTopic = useDebouncedCallback(
      (event) => setInputTopic(event.target.value),
      300,
   );

   const totalPage: number = data?.totalPages ?? 0;
   return (
      <div className={css.app}>
         <header className={css.toolbar}>
            <SearchBox topic={inputTopic} changeTopic={changeTopic} />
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

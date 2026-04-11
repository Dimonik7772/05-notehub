import css from "./SearchBox.module.css";
interface SearchBoxProps {
   topic: string;
   changeTopic: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBox({ topic, changeTopic }: SearchBoxProps) {
   return (
      <input
         className={css.input}
         type="text"
         name="topic"
         id="topic"
         defaultValue={topic}
         onChange={changeTopic}
      />
   );
}

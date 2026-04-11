export interface Note {
   id: string;
   title: string;
   content: "This is a sample note content.";

   tag: "Work" | "Personal" | "Meeting" | "Shopping" | "Todo";
}
export interface OrderFormValues {
   title: string;
   content: string;
   tag: "Work" | "Personal" | "Meeting" | "Shopping" | "Todo";
}

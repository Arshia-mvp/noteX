import NoteBook from "./components/NoteBook/NoteBook";
import Sidebar from "./components/Sidebar/Sidebar";
import ViewNotes from "./components/ViewNotes/ViewNotes";

function App() {
  return (
    <div className="min-h-screen w-full bg-gray-100 flex justify-center">
      <div className="flex w-full max-w-[1440px] h-screen overflow-hidden">
        <Sidebar />
        <NoteBook />
        <ViewNotes />
      </div>
    </div>
  );
}

export default App;
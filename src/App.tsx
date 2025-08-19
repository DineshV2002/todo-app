import { DndProvider } from "react-dnd"
import Calendar from "./components/calendar"
import { HTML5Backend } from "react-dnd-html5-backend"
// import Drag from "./components/drag"

const App = () => {
  return <DndProvider backend={HTML5Backend}>
    <Calendar />
  </DndProvider>

}

export default App

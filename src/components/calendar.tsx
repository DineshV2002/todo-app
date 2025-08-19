import { eachDayOfInterval, endOfMonth, format, startOfMonth } from "date-fns";
import Modal from "./modal";
import { useContext, useState, type ChangeEvent } from "react";
import { Context } from "../context/createContext";
import type { StateProps, TaskDetails } from "../interface/interface";
import Drop from "./drop";
import Drag from "./drag";
import { CiFilter } from "react-icons/ci";


const Calendar = () => {
    const today = new Date();
    const monthStart = startOfMonth(today);
    const monthEnd = endOfMonth(today);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const [modal, setModal] = useState(false);
    const [filter, setFilter] = useState(false);
    const { state, setState } = useContext(Context);

    const handleClickTile = (index: number) => {
        setState((prevState) => {
            prevState = { ...prevState, selectedIndex: index };
            return { ...prevState };
        });
        setModal(true);
    }

    const handleChange = (event: ChangeEvent) => {
        const { name, value } = (event.target as HTMLInputElement);
        setState((prevState: StateProps) => {
            prevState = {
                ...prevState, taskData: {
                    ...prevState.taskData, [name as keyof TaskDetails]: value,
                    currentIndex: prevState.selectedIndex
                }
            }
            return { ...prevState };
        })
    }

    const handleClose = () => {
        setModal(false);
    }

    const handleClickFilter = () => {
        setFilter(true);
    }

    const handleCloseFilter = () => {
        setFilter(false);
    }

    const handleChangeCheckBox = (event: ChangeEvent) => {
        const { value } = (event.target as HTMLInputElement);
        setState((prevState: StateProps) => {
            const isExist = prevState.selectedStatus.includes(value)
            if (!isExist)
                prevState = { ...prevState, selectedStatus: [...prevState.selectedStatus, value] }
            return { ...prevState };
        })

    }

    const handleSubmit = () => {
        setState((prevState: StateProps) => {
            const exists = prevState.taskPlans.some(
                plan => plan.taskName === prevState.taskData.taskName
            );

            if (!exists) {
                prevState = {
                    ...prevState,
                    taskPlans: [
                        ...prevState.taskPlans,
                        prevState.taskData
                    ]
                }
            }

            return { ...prevState };
        })

        setModal(false);
    }

    return <>
        <CiFilter onClick={handleClickFilter} />
        <Modal isOpen={filter} onClose={handleCloseFilter} height={30}>
            {['Todo', 'In-Progress', 'Review', 'Completed'].map((status, index) => {
                return <div key={index}><label><input type="checkbox" value={status} onChange={handleChangeCheckBox} />{status}</label></div>
            })}
        </Modal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', border: '1px solid' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => {
                return <div style={{ border: '1px solid', padding: '10px', textAlign: 'center' }} key={index}>{day.toUpperCase()}</div>
            })}
            {days.map((day, index) => {
                return <div className="daysList" key={index} onClick={() => handleClickTile(index)}>
                    <div className="currentDate" style={{ color: format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd') ? '#ffffff' : '#000000', backgroundColor: format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd') ? '#049be5' : '#fff' }}>{format(day, 'd')}</div>
                    <div className="taskList">
                        <Drop index={index}>
                            {state.taskPlans
                                .filter((task) => task.currentIndex === index && console.log(state.selectedStatus.includes(task.status!)))
                                .map((task, index) => (
                                    <div className="taskBar" style={{ gridColumnEnd: `span ${task.duration || 1}` }} key={index}>
                                        <Drag {...task} />
                                    </div>
                                ))}
                        </Drop>
                    </div>
                </div>
            })}
            <Modal isOpen={modal} onClose={handleClose}>
                <div className="modal-container">
                    <label>Name: <input className="task-name" name="taskName" value={state.taskData.taskName} placeholder="Task Name" type="text" onChange={handleChange} /></label>
                    <label>Status: <select className="status" name="status" value={state.taskData.status} onChange={handleChange}>
                        {['Todo', 'In Progress', 'Review', 'Completed'].map((status, index) => <option key={index} value={status}>{status}</option>)}
                    </select>
                    </label>
                    <div style={{ margin: '10px 0', display: 'flex', justifyContent: 'flex-end' }}>
                        <button style={{ margin: '0 10px', padding: '6px', borderRadius: '5px', outline: 'none', backgroundColor: '#049be5', color: '#fff' }} onClick={handleClose}>Close</button>
                        <button style={{ padding: '6px', borderRadius: '5px', outline: 'none', backgroundColor: '#049be5', color: '#fff' }} onClick={handleSubmit}>Save</button>
                    </div>
                </div>
            </Modal>
        </div >
    </>
}

export default Calendar;
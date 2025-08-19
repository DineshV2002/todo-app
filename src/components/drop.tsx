// drop.tsx
import { useDrop } from "react-dnd";
import { useContext } from "react";
import { Context } from "../context/createContext";
import type { DropProps, StateProps, TaskDetails } from "../interface/interface";

const Drop = ({ index, children }: DropProps) => {
    const { setState } = useContext(Context);

    const [{ isOver }, dropRef] = useDrop(() => ({
        accept: "TASK",         drop: (item: TaskDetails) => {

            console.log("Names::",item)
            setState((prev: StateProps) => ({
                ...prev,
                taskPlans: prev.taskPlans.map(task =>
                    task.taskName === item.taskName ? { ...task, currentIndex: index } : task
                ),
            }));
        },
        collect: (monitor) => ({
            isOver: monitor.isOver(),
        }),
    }));

    return (
        <div
            ref={dropRef as unknown as React.Ref<HTMLDivElement>}
            style={{
                minHeight: 40,
                backgroundColor: isOver ? "#e0ffe0" : "#f8f8f8",
                padding: 4,
                borderRadius: 4,
            }}
        >
            {children}
        </div>
    );
};

export default Drop;

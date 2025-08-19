import { useContext, useEffect, useRef, useState } from "react";
import { useDrag } from "react-dnd";
import { Context } from "../context/createContext";
import type { TaskDetails, StateProps } from "../interface/interface";

const Drag = (task: TaskDetails) => {
    const { setState } = useContext(Context);
    const [resizingSide, setResizingSide] = useState<"left" | "right" | null>(null);
    const startX = useRef<number | null>(null);

    const handleMouseDown = (side: "left" | "right") => (e: React.MouseEvent) => {
        e.stopPropagation();
        startX.current = e.clientX;
        setResizingSide(side);
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!resizingSide || startX.current === null) return;
        const deltaX = e.clientX - startX.current;
        const dayWidth = 100; // adjust as needed
        const dayDiff = Math.round(deltaX / dayWidth);

        if (dayDiff !== 0) {
            setState((prev: StateProps) => {
                const updatedPlans = prev.taskPlans.map((t) => {
                    if (t.taskName === task.taskName) {
                        if (resizingSide === "right") {
                            return {
                                ...t,
                                duration: Math.max(1, (t.duration || 1) + dayDiff),
                            };
                        } else if (resizingSide === "left") {
                            const newIndex = Math.max(0, t.currentIndex! + dayDiff);
                            const newDuration = (t.duration || 1) - dayDiff;

                            return {
                                ...t,
                                currentIndex: newIndex,
                                duration: Math.max(1, newDuration),
                            };
                        }
                    }
                    return t;
                });
                return { ...prev, taskPlans: updatedPlans };
            });

            startX.current = e.clientX;
        }
    };

    const handleMouseUp = () => {
        setResizingSide(null);
        startX.current = null;
    };

    useEffect(() => {
        if (resizingSide) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
        }
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [resizingSide]);

    const [, dragRef] = useDrag(() => ({
        type: "TASK",
        item: task,
    }));

    return (
        <div
            ref={dragRef as unknown as React.Ref<HTMLDivElement>}
            style={{
                position: "relative",
                height: "40px",
                backgroundColor: "#049be5",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "move",
                borderRadius: "4px",
            }}
        >
            {/* Left Resize Handle */}
            <div
                onMouseDown={handleMouseDown("left")}
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "6px",
                    cursor: "ew-resize",
                }}
            />
            Status: {task.status} &nbsp;
            {task.taskName}
            (number of days {task.duration})

            {/* Right Resize Handle */}
            <div
                onMouseDown={handleMouseDown("right")}
                style={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: "6px",
                    cursor: "ew-resize",
                }}
            />
        </div>
    );
};

export default Drag;

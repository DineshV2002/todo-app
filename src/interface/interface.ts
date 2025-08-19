import type { Dispatch, SetStateAction } from "react";

export interface StateProps {
    taskPlans: TaskDetails[],
    selectedIndex: number,
    taskData:TaskDetails,
    selectedStatus: string[]
}

export interface TaskDetails {
    taskName?: string,
    status?: string,
    currentIndex?: number | undefined,
    duration?: number | undefined;
}

export interface ContextState {
    state: StateProps;
    setState: Dispatch<SetStateAction<StateProps>>;
}

export interface DropProps {
    index: number;
    children: React.ReactNode;
}
import { createContext } from "react";
import type { ContextState } from "../interface/interface";

export const Context = createContext<ContextState>({ state: {
    taskPlans: [], selectedIndex: -1, taskData: {},
    selectedStatus: []
}, setState: () => { } });


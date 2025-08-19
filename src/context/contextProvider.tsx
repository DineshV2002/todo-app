import React, { useState, type FC } from 'react'
import { Context } from './createContext'
import type { ContextState, StateProps } from '../interface/interface';

const ContextProvider: FC<Readonly<{ children: React.ReactNode; }>> = ({ children }) => {
    const [state, setState] = useState<StateProps>({ taskPlans: [], selectedIndex: -1, taskData: {}, selectedStatus: [] });
    const initialStateProps: ContextState = { state, setState };
    return (
        <Context.Provider value={initialStateProps}>{children}</Context.Provider>
    )
}

export default ContextProvider;
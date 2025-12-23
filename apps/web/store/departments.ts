import { IDepartment } from "@repo/shared-types";
import { create } from "zustand";

interface DepartmentsState {
    selectedDepartment: IDepartment | null;
    setSelectedDepartment: (department: IDepartment) => void;
    resetSelectedDepartment: () => void;
}

export const useDepartmentsStore = create<DepartmentsState>((set) => ({
    selectedDepartment: null as IDepartment | null,
    setSelectedDepartment: (department: IDepartment) => set({ selectedDepartment: department }),
    resetSelectedDepartment: () => set({ selectedDepartment: null }),
}))
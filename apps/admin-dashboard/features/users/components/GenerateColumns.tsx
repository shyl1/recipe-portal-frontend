import type { ColumnDef } from "@tanstack/react-table";
import type { User } from "../types";
import { features } from "@/components/table/tableConfig";

export const columns: ColumnDef<typeof features ,User>[] = [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "role",
        header: "Role",
    },
    {
        accessorKey: "status",
        header: "Status",
    },
    {
        accessorKey: "createdAt",
        header: "Created At",
    },
];
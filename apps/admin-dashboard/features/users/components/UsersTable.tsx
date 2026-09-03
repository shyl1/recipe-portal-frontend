"use client";

import type { User } from "../types";
import { Table } from "@/components/table/Table";

import { columns } from "./GenerateColumns";

type UsersTableProps = {
    users: User[];
};

export function UsersTable({ users }: UsersTableProps) {
   



    return (
        <Table
            data={users}
            columns={columns}
        />
    );
}
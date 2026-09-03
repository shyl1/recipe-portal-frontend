import type { ColumnDef } from "@tanstack/react-table";
import type { User } from "../types";

export const columns: ColumnDef<User, unknown>[] = [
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
//   {
//     id: "actions",
//     header: "Actions",
//     cell: ({ row }) => (
//       <DropDown>
//         <button onClick={() => console.log("Delete", row.original)}>
//           Delete
//         </button>

//         <button onClick={() => console.log("Edit", row.original)}>
//           Edit
//         </button>
//       </DropDown>
//     ),
//   },
];
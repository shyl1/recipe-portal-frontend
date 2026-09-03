import { UsersFilters } from "@/features/users/components/UsersFilters";
import { UsersTable } from "@/features/users/components/UsersTable";
import { usersMock } from "@/features/users/data/users.mock";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Users
        </h1>

        <p className="text-gray-500">
          Manage system users
        </p>
      </div>

      {/* <UsersFilters /> */}

      <UsersTable users={usersMock} />
    </div>
  );
}
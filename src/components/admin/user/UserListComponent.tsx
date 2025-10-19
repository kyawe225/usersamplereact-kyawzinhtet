import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";
import type { UserDto } from "../../../models/UserDto";
import TableComponent from "../../shared/TableComponent";
import { useNavigate } from "react-router";

export const UserListComponent = ({ realData }: { realData: UserDto[] }) => {
  const router = useNavigate();
  const data: UserDto[] = [
    {
      email: "admin@gmail.com",
      password: "password",
      gender: "male",
      id: crypto.randomUUID().toString(),
      name: "admin",
      role: "admin",
    },
    {
      email: "zawmin@gmail.com",
      password: "password",
      gender: "female",
      id: crypto.randomUUID().toString(),
      name: "zawmin",
      role: "admin",
    },
    {
      email: "zaymin@gmail.com",
      password: "password",
      gender: "female",
      id: crypto.randomUUID().toString(),
      name: "zaymin",
      role: "member",
    },
    {
      email: "zoelay@gmail.com",
      password: "password",
      gender: "male",
      id: crypto.randomUUID().toString(),
      name: "zoelay",
      role: "member",
    },
    {
      email: "soelay@gmail.com",
      password: "password",
      gender: "male",
      id: crypto.randomUUID().toString(),
      name: "soelay",
      role: "member",
    },
  ];

  const deleteUser = (id: string) => {
    console.log(`deleted User ${id}`);
  };
  const updateUser = (id: string) => {
    router(`/admin/user/update/${id}`);
  };

  const columnHelper = createColumnHelper<UserDto>();

  const defineColumns = [
    columnHelper.accessor("name", {
      cell: (value) => value.getValue(),
      footer: (prop) => prop.column.id,
      header: () => "Name",
    }),
    columnHelper.accessor("email", {
      cell: (value) => value.getValue(),
      footer: (prop) => prop.column.id,
      header: () => "Email",
    }),
    columnHelper.accessor("gender", {
      cell: (value) => value.getValue(),
      footer: (prop) => prop.column.id,
      header: () => "Gender",
    }),
    columnHelper.accessor("role", {
      cell: (value) => value.getValue(),
      footer: (prop) => prop.column.id,
      header: () => "Role",
    }),
    columnHelper.display({
      id: "Action",
      cell: (props) => (
        <div>
          <button onClick={() => deleteUser(props.row.original.id || "")}>
            Delete
          </button>
          <button onClick={() => updateUser(props.row.original.id || "")}>
            Update
          </button>
        </div>
      ),
      footer: (prop) => prop.column.id,
      header: () => "Actions",
    }),
  ];

  return (
    <>
      <TableComponent<UserDto>
        realData={data}
        columns={defineColumns as ColumnDef<UserDto>[]}
      />
    </>
  );
};

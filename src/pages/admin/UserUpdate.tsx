import { useRoutes } from "react-router";
import { UserFormComponent } from "../../components/admin/user/UserFormComponent";
import type { UserDto } from "../../models/UserDto";
import { useParams } from "react-router";

export default function UserUpdate() {
  const { id } = useParams();

  const tempUser: UserDto = {
    id: id,
    email: "admin@gmail.com",
    password: "password",
    gender: "male",
    name: "admin",
    role: "admin",
  };
  return <UserFormComponent user={tempUser} />;
}

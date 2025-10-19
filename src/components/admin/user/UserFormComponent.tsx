import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import type { UserDto } from "../../../models/UserDto";
import { Utilility } from "../../../shared/utils";
import { ErrorComponent } from "../../shared/ErrorComponent";

export function UserFormComponent({ user }: { user?: UserDto }) {
  const emptyUserDto: UserDto = {
    email: "",
    name: "",
    password: "",
    gender: "",
    role: "",
    id: "",
  };
  const [userDto, setUserDto] = useState<UserDto>({
    ...(user ?? emptyUserDto),
  });
  const [valid, setValid] = useState<boolean>();
  const [message, setMessage] = useState<string[] | null>(null);

  const setEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserDto({ ...userDto, email: event.target.value });
  };

  const setNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserDto({ ...userDto, name: event.target.value });
  };

  const setPasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserDto({ ...userDto, password: event.target.value });
  };

  const setGenderChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserDto({ ...userDto, gender: event.target.value });
  };

  const setRoleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserDto({ ...userDto, role: event.target.value });
  };

  const submit = (event: FormEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isValid()) {
      console.log("bye sening to server");
    }
  };

  const isValid = () => {
    let noError = true;
    const message: string[] = [];
    if (Utilility.IsEmpty(userDto.email)) {
      noError = false;
      message.push("Required Email");
    }
    if (Utilility.IsEmpty(userDto.gender)) {
      noError = false;
      message.push("Required Gender");
    }
    if (Utilility.IsEmpty(userDto.name)) {
      noError = false;
      message.push("Required Name");
    }
    if (Utilility.IsEmpty(userDto.password)) {
      noError = false;
      message.push("Required Password");
    }
    if (Utilility.IsEmpty(userDto.role || "")) {
      noError = false;
      message.push("Required Role");
    }
    setMessage(message);
    setValid(noError);

    return noError;
  };

  const reset = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setUserDto(emptyUserDto);
    setValid(true);
    setMessage(null);
  };

  return (
    <>
      {valid ? "" : <ErrorComponent errors={message ?? []} />}
      <form>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={userDto.name}
            onChange={setNameChange}
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={userDto.email}
            onChange={setEmailChange}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={userDto.password}
            onChange={setPasswordChange}
          />
        </div>
        <div>
          <label htmlFor="gender">Gender</label>
          <input
            type="radio"
            name="gender"
            id="gender"
            value="male"
            checked={userDto.gender == "male" ? true : false}
            onChange={setGenderChange}
          />
          <span>Male</span>
          <input
            type="radio"
            name="gender"
            id="gender"
            value="female"
            checked={userDto.gender == "female" ? true : false}
            onChange={setGenderChange}
          />
          <span>Female</span>
        </div>
        <div>
          <label htmlFor="role">Role</label>
          <input
            type="radio"
            name="role"
            id="role"
            value="admin"
            checked={userDto.role == "admin" ? true : false}
            onChange={setRoleChange}
          />
          <span>Admin</span>
          <input
            type="radio"
            name="role"
            id="role"
            value="member"
            checked={userDto.role == "member" ? true : false}
            onChange={setRoleChange}
          />
          <span>Member</span>
        </div>
        <div>
          <button type="submit" onClick={submit}>
            Register
          </button>
          <button onClick={reset}>Reset</button>
        </div>
      </form>
    </>
  );
}

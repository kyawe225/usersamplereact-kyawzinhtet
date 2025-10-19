import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import type { UserDto } from "../../models/UserDto";
import { Utilility } from "../../shared/utils";
import { ErrorComponent } from "../shared/ErrorComponent";

export default function RegisterForm() {
  const emptyUserDto: UserDto = {
    email: "",
    gender: "",
    name: "",
    password: "",
    role: "member",
    id: undefined,
  };
  const [valid, setValid] = useState<boolean>();
  const [message, setMessage] = useState<string[] | null>(null);
  const [userDto, setUserDto] = useState<UserDto>(emptyUserDto);

  useEffect(() => {}, [valid]);

  const reset = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setUserDto(emptyUserDto);
    setValid(true);
    setMessage(null);
  };

  const submit = (event: FormEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isValid()) {
      console.log("bye sening to server");
    }
  };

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

  return (
    <>
      {valid ? (
        message == null ? (
          ""
        ) : (
          message.map((p) => p)
        )
      ) : (
        <ErrorComponent errors={message || []} />
      )}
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
            value="Male"
            checked={userDto.gender == "Male" ? true : false}
            onChange={setGenderChange}
          />
          <span>Male</span>
          <input
            type="radio"
            name="gender"
            id="gender"
            value="Female"
            checked={userDto.gender == "Female" ? true : false}
            onChange={setGenderChange}
          />
          <span>Female</span>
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

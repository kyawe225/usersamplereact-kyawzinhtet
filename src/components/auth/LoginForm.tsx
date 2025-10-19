import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import { type UserLoginDto } from "../../models/UserDto";
import { Utilility } from "../../shared/utils";
import { ErrorComponent } from "../shared/ErrorComponent";

export default function LoginForm() {
  const emptyUser: UserLoginDto = {
    email: "",
    password: "",
  };
  const [user, setUser] = useState<UserLoginDto>(emptyUser);
  const [valid, setValid] = useState<boolean>(true);
  const [message, setMessage] = useState<string[]>([]);

  useEffect(() => {}, [valid]);

  const resetAllFields = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setUser(emptyUser);
    setMessage([]);
    setValid(true);
  };

  const setUserEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setUser((i) => ({
      ...i,
      email: event.target.value,
    }));
  };

  const setUserPassword = (event: ChangeEvent<HTMLInputElement>) => {
    setUser((i) => ({
      ...i,
      password: event.target.value,
    }));
  };

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    console.log("somethings");
    const validation = isValid();
    if (validation) {
      console.log("sending to server");
      console.log(valid);
    }
    console.log("bye bye");
  };

  const isValid = () => {
    let isValid = true;
    const message: string[] = [];
    if (Utilility.IsEmpty(user.email)) {
      message.push("Required Email");
      isValid = false;
    }
    if (Utilility.IsEmpty(user.password)) {
      message.push("Required Password");
      isValid = false;
    }
    setMessage(message);
    setValid(isValid);

    return isValid;
  };

  return (
    <>
      {valid ? "" : <ErrorComponent errors={message} />}
      <form onSubmit={send}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={setUserEmail}
            value={user.email}
          ></input>
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={setUserPassword}
            value={user.password}
          ></input>
        </div>
        <div>
          <button type="submit">Login</button>
          <button onClick={resetAllFields}>Reset</button>
        </div>
      </form>
    </>
  );
}

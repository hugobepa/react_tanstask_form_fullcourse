https://tanstack.com/form/latest/docs/installation
https://github.com/alialaa/tanstack-form-course/blob/first-form/src/lib/RegisterForm.tsx

0. terminal: npm i @tanstack/react-form
   npm i @tanstack/react-devtools
   npm i @tanstack/react-form-devtools
1. add devtools , "src\main.tsx":

```
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { formDevtoolsPlugin } from "@tanstack/react-form-devtools";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <TanStackDevtools plugins={[formDevtoolsPlugin()]} />
  </StrictMode>
);
```

2. crear interfaces y archivo, "src\lib\RegisterForm.tsx":

```
interface RegisterForm {
  firstName: string;
  lastName: string;
  age: number | undefined;
  email: string;
  password: string;
  confirmPassword: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  skills: Array<{
    name: string;
    id: string;
    level: "beginner" | "intermediate" | "expert";
  }>;
  acceptTerms: boolean;
}
```

3. llamar archivo "src\App.tsx":

```
import "./App.css";
import RegisterForm from "./lib/RegisterForm";

function App() {
  return (
    <>
      <div className="flex min-h-svh flex-col items-center justify-center">
        <RegisterForm />
      </div>
    </>
  );
}
```

4. crear valores inciales, "src\lib\RegisterForm.tsx":

```
const defaultValues: RegisterForm = {
  firstName: "",
  lastName: "",
  age: undefined,
  email: "",
  password: "",
  confirmPassword: "",
  address: { street: "", city: "", state: "", zipCode: "" },
  skills: [],
  acceptTerms: false,
};

```

5. utilizar defaultValues en form, "src\lib\RegisterForm.tsx":

```
import { formOptions, useForm } from "@tanstack/react-form";

const formOpts = formOptions({
  defaultValues,
});

export default function RegisterForm() {
  const form = useForm({ ...formOpts });
  return (
    <div>
      <h1>RegisterForm</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <form.Field name="firstName">
          {(field) => {
            return <></>;
          }}
        </form.Field>
      </form>
    </div>
```

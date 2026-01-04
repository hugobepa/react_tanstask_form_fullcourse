https://tanstack.com/form/latest/docs/installation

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

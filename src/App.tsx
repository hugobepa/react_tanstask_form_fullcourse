import { Button } from "@/components/ui/button";
import "./App.css";
import RegisterForm from "./lib/RegisterForm";

function App() {
  return (
    <>
      <div className="flex min-h-svh flex-col items-center justify-center">
        <Button className="bg-amber-300">Click me</Button>
        <RegisterForm />
      </div>
    </>
  );
}

export default App;

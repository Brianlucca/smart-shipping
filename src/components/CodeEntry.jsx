import { useState } from "react";
import { Keyboard } from "lucide-react";
import CodeForm from "./CodeForm";
import { sessionPath } from "../utils/route";

export default function CodeEntry() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 flex flex-col items-center sm:mt-3 lg:items-start">
      <button
        type="button"
        className="btn min-h-[52px] w-full max-w-sm border-accent bg-accent/10 text-base sm:min-h-[44px] sm:w-auto sm:border-line sm:bg-transparent sm:text-sm"
        onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <Keyboard className="h-4 w-4 text-accent" aria-hidden="true" />
        Tenho um código
      </button>
      {open && (
        <div className="mt-3 w-full max-w-sm text-left">
          <CodeForm onResolved={({ id }) => window.location.assign(sessionPath(id))} />
        </div>
      )}
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";

function ClubFooter() {
  return (
    <footer className="mt-auto flex items-center justify-center gap-3 border-t border-gray-200 pt-5">
      <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-400" />

      <p className="text-sm text-gray-500 text-center">
        Otvorite karticu kluba za pristup njegovim detaljima.
      </p>
    </footer>
  );
}

export default ClubFooter;

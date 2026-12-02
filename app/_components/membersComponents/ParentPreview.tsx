import { CreateParentData } from "@/app/schema";
import { UserRound, Trash2, Pencil } from "lucide-react";

type Props = {
  parent?: CreateParentData;
  onRemove: () => void;
  onEdit: () => void;
};

function ParentPreview({ parent, onRemove, onEdit }: Props) {
  if (!parent) return null;

  return (
    <div className="group rounded-xl border border-border bg-card p-2 transition-colors hover:border-primary/40 border-gray-300">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRound size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">
            {parent.firstName} {parent.lastName}
          </p>

          <p className="mt-1 break-all text-xs text-muted-foreground">
            {parent.email}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onEdit}
            aria-label="Uredi roditelja"
            title="Uredi roditelja"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={onRemove}
            aria-label="Ukloni roditelja"
            title="Ukloni roditelja"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ParentPreview;

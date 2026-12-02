import Spinner from "@/app/_components/Spinner";

function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-1 bg-gray-50">
      <Spinner text={"Učitavanje podataka kluba"} />
    </div>
  );
}

export default Loading;

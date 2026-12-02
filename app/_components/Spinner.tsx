type SpinnerProps = {
  text: string;
};

function Spinner({ text }: SpinnerProps) {
  return (
    <div className="grid min-h-50 w-full place-items-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />
      <p className="text-base font-medium text-gray-800">{text}</p>
    </div>
  );
}

export default Spinner;

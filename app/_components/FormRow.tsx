type FormRowProps = {
  children: React.ReactNode;
};

function FormRow({ children }: FormRowProps) {
  return <div className="grid gap-5 sm:grid-cols-2">{children}</div>;
}

export default FormRow;

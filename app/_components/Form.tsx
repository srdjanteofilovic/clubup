type FormProps = {
  children: React.ReactNode;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
};

function Form({ children, onSubmit }: FormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {children}
    </form>
  );
}

export default Form;

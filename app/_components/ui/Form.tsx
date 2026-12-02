type FormProps = {
  children: React.ReactNode;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  action?: (formData: FormData) => void | Promise<void>;
};

function Form({ children, onSubmit, action }: FormProps) {
  return (
    <form action={action} onSubmit={onSubmit} className="space-y-5">
      {children}
    </form>
  );
}

export default Form;

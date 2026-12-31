import Field from './Field';
import Input from './Input';

function TextField({ name, label, register, rules, error, ...props }) {
  return (
    <Field label={label} htmlFor={name} error={error?.message}>
      <Input
        id={name}
        type="text"
        aria-invalid={!!error}
        aria-describedby={error && `${name}-error`}
        {...props}
        {...register(name, rules)}
      />
    </Field>
  );
}

export default TextField;

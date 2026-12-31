import { Controller } from 'react-hook-form';
import Field from './Field';
import MaskedInput from './MaskedInput';

function MaskedField({ name, label, control, rules, error, onComplete, ...props }) {
  return (
    <Field label={label} htmlFor={name} error={error?.message}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <MaskedInput
            id={name}
            aria-invalid={!!error}
            aria-describedby={error && `${name}-error`}
            value={field.value ?? ''}
            inputRef={field.ref}
            onBlur={field.onBlur}
            onAccept={(value) => field.onChange(value)}
            onComplete={onComplete}
            {...props}
          />
        )}
      />
    </Field>
  );
}

export default MaskedField;

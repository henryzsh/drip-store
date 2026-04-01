import { IMaskInput } from 'react-imask';
import { inputBaseClass } from './inputBaseClass';

function MaskedInput({ className = '', ...props }) {
  return (
    <IMaskInput
      className={`${inputBaseClass} ${className}`}
      {...props}
    />
  );
}

export default MaskedInput;
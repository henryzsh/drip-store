import { forwardRef } from 'react';
import { inputBaseClass } from './inputBaseClass';

const Input = forwardRef(({ className = '', ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`${inputBaseClass} ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
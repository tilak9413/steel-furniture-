import React from 'react';
import { Form } from 'react-bootstrap';

interface CustomCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ label, error, className, ...props }) => {
    return (
        <Form.Group className={`mb-3 ${className}`}>
            <Form.Check
                type="checkbox"
                label={label}
                isInvalid={!!error}
                {...props}
            />
            {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
        </Form.Group>
    );
};

export default CustomCheckbox;

import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    disabled = false,
    ...props
}) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gold-500 text-black hover:bg-gold-600 focus:ring-gold-500',
        secondary: 'bg-black text-gold-500 hover:bg-grey-800 focus:ring-gold-500',
        outline: 'border-2 border-gold-500 text-gold-500 bg-transparent hover:bg-gold-500 hover:text-black focus:ring-gold-500',
        ghost: 'text-gold-500 bg-transparent hover:bg-gold-500 hover:text-black focus:ring-gold-500'
    };

    const sizes = {
        sm: 'px-3 py-2 text-sm rounded-md',
        md: 'px-6 py-3 text-base rounded-lg',
        lg: 'px-8 py-4 text-lg rounded-xl'
    };

    const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
        <button
            type={type}
            className={classes}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;

import React from 'react';

const Card = ({
    children,
    className = '',
    hover = true,
    padding = 'p-6'
}) => {
    const baseClasses = 'bg-white rounded-lg shadow-lg transition-all duration-300';
    const hoverClasses = hover ? 'hover:shadow-xl hover:scale-105 hover:border-gold-500 border border-transparent' : '';

    const classes = `${baseClasses} ${hoverClasses} ${padding} ${className}`;

    return (
        <div className={classes}>
            {children}
        </div>
    );
};

export default Card;

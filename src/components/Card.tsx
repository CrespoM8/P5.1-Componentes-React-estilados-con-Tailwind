import React from 'react';

interface CardProps {
    title?: string;
    description?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({
    title,
    description,
    children,
    footer,
    className = ''
}) => {
    return (
        <div className={`bg-surface rounded-xl shadow-card overflow-hidden border border-gray-100 ${className}`}>
            {(title || description) && (
                <div className="px-6 py-4 border-b border-gray-100">
                    {title && <h3 className="text-lg font-semibold text-secondary-focus font-display">{title}</h3>}
                    {description && <p className="text-sm text-secondary mt-1">{description}</p>}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
            {footer && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
                    {footer}
                </div>
            )}
        </div>
    );
};

export default Card;

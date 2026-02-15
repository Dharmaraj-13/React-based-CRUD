import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-lg bg-white shadow-xl dark:bg-gray-900 animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between border-b p-4 dark:border-gray-800">
                    <h2 className="text-lg font-semibold dark:text-white">{title}</h2>
                    <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">
                        <X className="h-4 w-4" />
                    </Button>
                </div>
                <div className="p-4">{children}</div>
                {footer && (
                    <div className="flex justify-end gap-2 border-t p-4 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 rounded-b-lg">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export { Modal };

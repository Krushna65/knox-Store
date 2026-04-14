'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface BagItem {
    id: string;
    name: string;
    price: number;
    image_url: string;
    quantity: number;
}

interface BagContextType {
    bag: BagItem[];
    addToBag: (product: any) => void;
    removeFromBag: (productId: string) => void;
    clearBag: () => void;
    totalItems: number;
    subtotal: number;
    isBagOpen: boolean;
    setIsBagOpen: (isOpen: boolean) => void;
}

const BagContext = createContext<BagContextType | undefined>(undefined);

export function BagProvider({ children }: { children: React.ReactNode }) {
    const [bag, setBag] = useState<BagItem[]>([]);
    const [isBagOpen, setIsBagOpen] = useState(false);

    // Load bag from localStorage on init
    useEffect(() => {
        const savedBag = localStorage.getItem('knox_bag');
        if (savedBag) {
            try {
                setBag(JSON.parse(savedBag));
            } catch (e) {
                console.error('Failed to parse bag from localStorage', e);
            }
        }
    }, []);

    // Save bag to localStorage on change
    useEffect(() => {
        localStorage.setItem('knox_bag', JSON.stringify(bag));
    }, [bag]);

    const addToBag = (product: any) => {
        setBag((prevBag) => {
            const existingItem = prevBag.find((item) => item.id === product.id);
            if (existingItem) {
                return prevBag.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevBag, { ...product, quantity: 1 }];
        });
        setIsBagOpen(true); // Open bag when item is added
    };

    const removeFromBag = (productId: string) => {
        setBag((prevBag) => prevBag.filter((item) => item.id !== productId));
    };

    const clearBag = () => {
        setBag([]);
    };

    const totalItems = bag.reduce((total, item) => total + item.quantity, 0);
    const subtotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <BagContext.Provider
            value={{
                bag,
                addToBag,
                removeFromBag,
                clearBag,
                totalItems,
                subtotal,
                isBagOpen,
                setIsBagOpen,
            }}
        >
            {children}
        </BagContext.Provider>
    );
}

export function useBag() {
    const context = useContext(BagContext);
    if (context === undefined) {
        throw new Error('useBag must be used within a BagProvider');
    }
    return context;
}

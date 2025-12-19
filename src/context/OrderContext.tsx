import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Ingredient } from '../types';

interface OrderContextType {
    orderItems: Ingredient[];
    addToOrder: (newItems: Ingredient[]) => void;
    clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
    const [orderItems, setOrderItems] = useState<Ingredient[]>([]);

    const addToOrder = (newItems: Ingredient[]) => {
        setOrderItems((prevItems) => {
            const updatedItems = [...prevItems];

            newItems.forEach((newItem) => {
                const existingItemIndex = updatedItems.findIndex(
                    (item) => item.name === newItem.name && item.unit === newItem.unit
                );

                if (existingItemIndex > -1) {
                    // Merge existing item
                    updatedItems[existingItemIndex] = {
                        ...updatedItems[existingItemIndex],
                        amount: updatedItems[existingItemIndex].amount + newItem.amount,
                    };
                } else {
                    // Add new item
                    updatedItems.push(newItem);
                }
            });

            return updatedItems;
        });
    };

    const clearOrder = () => {
        setOrderItems([]);
    };

    return (
        <OrderContext.Provider value={{ orderItems, addToOrder, clearOrder }}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrder() {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrder must be used within an OrderProvider');
    }
    return context;
}

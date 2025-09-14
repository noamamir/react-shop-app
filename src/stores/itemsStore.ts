import type {Item} from "../models/item.ts";
import {create} from 'zustand'
import {persist} from 'zustand/middleware'

interface storeState {
    items: Item[];
    selectedItem: Item | null;
    isAddingNewItem: boolean
    addItem: (item: Partial<Item>) => void;
    updateItem: (id: number, item: Partial<Item>) => void;
    deleteItem: (id: number) => void;
    setSelectedItem: (item: Item | null) => void;
    setIsAddingNewItem: (isAddingNew: boolean) => void;
    loadInitialItems: () => void;
    initializeFromUrl: () => void;
}

const initialItems: Item[] = [
    {
        id: 312321332,
        name: "Laptop",
        price: 321,
        creationDate: new Date('2024-05-01'),
        description: "very nice laptop, it works sometimes ",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 312321333,
        name: "Mouse",
        price: 21,
        creationDate: new Date('2024-05-02'),
        description: "very nice mouse, it needs a mouse pad to work well ",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 312321335,
        name: "Mouse Pad",
        price: 3,
        creationDate: new Date('2024-05-05'),
        description: "very nice mousepad, it needs a mouse to be usefull",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 312321336,
        name: "Keyboard",
        price: 10,
        creationDate: new Date('2024-07-01'),
        description: "very nice keyboard, it works sometimes ",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 312321337,
        name: "Monitor",
        price: 400,
        creationDate: new Date('2025-05-01'),
        description: "4k monitor, for heavy gamers only, 144hz, good stuff, works sometimes",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 312321399,
        name: "Personal Computer",
        price: 321,
        creationDate: new Date('2024-05-01'),
        description: "very nice laptop, it works sometimes ",
        image: "https://picsum.photos/id/237/200/300"
    },
    {
        id: 3123213212,
        name: "Camera",
        price: 100,
        creationDate: new Date('2024-07-01'),
        description: "very nice camera, it works sometimes ",
        image: "https://picsum.photos/id/237/200/300"
    }
]

const getItemIdFromUrl = (): number | null => {
    const hash = window.location.hash;

    const productMatch = hash.match(/^#\/product\/(\d+)$/);
    if (productMatch) {
        return parseInt(productMatch[1], 10);
    }

    return null;
}

const isNewItemFromUrl = (): boolean => {
    return window.location.hash === '#/new';
}

export const useItemStore = create<storeState>()(
    persist(
        (set, get) => ({
            items: [],
            selectedItem: null,
            isAddingNewItem: false,

            addItem: (item) => {
                const newItem: Item = {
                    ...item,
                    id: Date.now(),
                    creationDate: new Date(),
                }

                set((state) => ({
                    items: [...state.items, newItem],
                    isAddingNewItem: false,
                    selectedItem: newItem,
                }));

                window.history.pushState({}, '', `#/product/${newItem.id}`);
            },

            updateItem: (id: number, updatedFields: Partial<Item>) => {
                set((state) => ({
                    items: state.items.map(item => item.id === id ? {...item, ...updatedFields} : item),

                    selectedItem: state.selectedItem?.id === id ? {...state.selectedItem, ...updatedFields} : state.selectedItem,
                }))
            },

            deleteItem: (id: number) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                    selectedItem: state.selectedItem?.id === id ? null : state.selectedItem,
                }))

                // Update URL to home when deleting selected item
                const currentState = get();
                if (currentState.selectedItem?.id === id) {
                    window.history.pushState({}, '', `#/`);
                }
            },

            setSelectedItem: (item: Item | null) => {
                set({selectedItem: item, isAddingNewItem: false});

                if (item !== null) {
                    window.history.pushState({}, '', `#/product/${item.id}`);
                } else {
                    window.history.pushState({}, '', `#/`);
                }
            },

            setIsAddingNewItem: (isAddingNewItem: boolean) => {
                set({isAddingNewItem: isAddingNewItem, selectedItem: null});

                if (isAddingNewItem) {
                    window.history.pushState({}, '', `#/new`);
                } else {
                    window.history.pushState({}, '', `#/`);
                }
            },

            loadInitialItems: () => {
                const storedItems = get().items
                if (storedItems.length === 0) {
                    set({items: initialItems})
                }
            },

            initializeFromUrl: () => {
                const state = get();

                if (isNewItemFromUrl()) {
                    set({
                        isAddingNewItem: true,
                        selectedItem: null
                    });
                    return;
                }

                const itemId = getItemIdFromUrl();
                if (itemId !== null) {
                    const foundItem = state.items.find(item => item.id === itemId);
                    if (foundItem) {
                        set({
                            selectedItem: foundItem,
                            isAddingNewItem: false
                        });
                    } else {
                        console.warn(`Item with ID ${itemId} not found, redirecting to home`);
                        window.history.replaceState({}, '', `#/`);
                        set({
                            selectedItem: null,
                            isAddingNewItem: false
                        });
                    }
                } else {
                    set({
                        selectedItem: null,
                        isAddingNewItem: false
                    });
                }
            }
        }),
        {
            name: "saved-items",
            partialize: (state) => ({items: state.items}),
        }
    )
)
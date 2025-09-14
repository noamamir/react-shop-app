import type {Item} from "../../models/item.ts";
import img from "../../assets/default.jpg";
import {useItemStore} from "../../stores/itemsStore.ts";

interface ItemListPreviewProps {
    item: Item
    isSelected: boolean
}

export const ItemListPreview = ({item, isSelected}: ItemListPreviewProps) => {
    const {
        deleteItem,
        setSelectedItem,
    } = useItemStore()

    const handleDelete = () => {
        deleteItem(item.id)
    }


    return (
        <div onClick={() => setSelectedItem(item)}
             className={`bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-lg transition-all ${isSelected ? ' border-blue-500' : 'border-gray-300'}`}>
            <div className='flex justify-between items-center'>
                <div className="flex items-center">
                    <div>
                        <img
                            src={img}
                            alt="Product"
                            className="w-64 h-48 rounded-lg border-2 border-gray-200"
                        />
                    </div>
                    <div className='ml-4'>
                        <h3 className="font-semibold text-lg"> {item.name} </h3>
                        <p className="font-semibold text-lg"> {item.price}$ </p>
                        <p className="font-semibold text-sm"> {new Date(item.creationDate).toLocaleDateString()} </p>
                    </div>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDelete();
                    }}
                    className="px-4 py-2 bg-red-500 text-white rounded self-end">
                    Delete
                </button>
            </div>

        </div>
    )
}
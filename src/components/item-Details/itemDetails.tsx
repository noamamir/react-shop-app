import {useItemStore} from "../../stores/itemsStore.ts";
import {useEffect, useState} from "react";
import {useForm} from 'react-hook-form';
import img from '../../assets/default.jpg'

interface ItemsFormData {
    name: string;
    description: string;
    price: number;
}

export const ItemDetails = () => {
    const {
        selectedItem,
        updateItem,
        deleteItem,
        setSelectedItem,
        addItem,
        isAddingNewItem,
        setIsAddingNewItem
    } = useItemStore()

    const [isEditing, setIsEditing] = useState<boolean>(false)


    const {control, register, handleSubmit, reset, formState: {errors, isDirty, isValid}} = useForm<ItemsFormData>({
        mode: 'onChange',
        defaultValues: {
            name: '',
            description: '',
            price: 1,
        }
    });

    useEffect(() => {
        if (isAddingNewItem) {
            reset({
                name: '',
                description: '',
                price: 1,
            })
            setIsEditing(false);
        } else if (selectedItem) {
            reset({
                name: selectedItem.name,
                description: selectedItem.description,
                price: selectedItem.price,
            })

            setIsEditing(false)
        }
    }, [selectedItem, isAddingNewItem, reset, setIsAddingNewItem])

    const onSubmit = (data: ItemsFormData) => {
        if (isAddingNewItem) {
            addItem({
                name: data.name,
                description: data.description,
                price: data.price,
            })
        } else if (selectedItem && isEditing) {
            updateItem(selectedItem.id, data)
            setIsEditing(false)
        }
    }

    const handleDelete = () => {
        if (selectedItem) {
            deleteItem(selectedItem.id)
            setSelectedItem(null)
        }
    }

    const handleCancel = () => {
        if (isAddingNewItem) {
            setIsAddingNewItem(false)
        } else if (selectedItem) {
            reset({
                name: selectedItem.name,
                description: selectedItem.description,
                price: selectedItem.price,
            });
            setIsEditing(false)
        }
    }


    const formMode = isEditing || isAddingNewItem
    const formValues = control._formValues

    if (!selectedItem && !isAddingNewItem) {
        return (
            <div className="bg-gray-50 rounded-2xl flex items-center justify-center">
                <div className="text-center text-2xl">
                    <p> no Item Selected</p>
                    <p> Click on any item to view Details</p>
                    <p> Click on Add to add a new item</p>
                </div>
            </div>
        )
    }
    return (
        <div className="space-y-3 bg-white rounded-2xl shadow-2xl p-6 border border-gray-200 min-h-[600px]">
            <div className="flex items-center justify-between">
                <h2 className='font-bold text-gray-800'>
                    {isAddingNewItem ? 'Add New Item' : (isEditing ? 'Edit Item' : 'Item Details')}
                </h2>
                <div className="flex gap-2">
                    {!formMode && selectedItem && (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="px-4 py-2 bg-blue-500 text-white rounded">
                                Edit
                            </button>
                        </>
                    )}
                    {formMode && (
                        <>
                            <button
                                onClick={handleSubmit(onSubmit)}
                                disabled={!isValid || (isEditing && !isDirty)}
                                className="px-4 py-2 bg-green-600 text-white rounded disabled:bg-gray-400 disabled:cursor-not-allowed">
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-4 py-2 bg-gray-500 text-white rounded">
                                Cancel
                            </button>
                        </>
                    )}
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className=''>
                    <img
                        src={img}
                        alt="Product"
                        className="w-64 h-48 rounded-lg border-2 border-gray-200"
                    />
                </div>
                <div>
                    <label className="block font-bold mb-1 test-md text-gray-800">
                        Name
                    </label>
                    {formMode ? (
                        <>
                            <input
                                {...register('name', {
                                    required: 'Name is required',
                                    maxLength: {
                                        value: 30,
                                        message: 'Name must be shorter than 30 chars'
                                    }
                                })}
                                type="text"
                                className={`w-full px-4 py-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                            >
                            </input>
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1"> {errors.name.message} </p>
                            )}
                        </>
                    ) : (
                        <p className="text-xl font-semibold text-gray-800 py-2 px-4"> {formValues.name}</p>
                    )}
                </div>
                <div>
                    <label className="block font-bold mb-1 test-md text-gray-800">
                        Name
                    </label>
                    {formMode ? (
                        <>
                            <textarea
                                {...register('description')}
                                maxLength={200}
                                className={`w-full px-4 py-2 border rounded-md`}
                                placeholder="Enter description (optional)"
                            >
                            </textarea>

                        </>
                    ) : (
                        <p className="  text-gray-600 leading-relaxed py-2 px-4 ">
                            {formValues.description || 'No description'}</p>
                    )}
                </div>
                <div>
                    <label className="block font-bold mb-1 test-md text-gray-800">
                        Price
                    </label>
                    {formMode ? (
                        <>
                            <input
                                {...register('price', {
                                    required: 'Price is required',
                                    min: {
                                        value: 1,
                                        message: 'Price must be larger than 1'
                                    },
                                    valueAsNumber: true
                                })}
                                type="number"
                                step="1"
                                className={`w-full px-4 py-2 border rounded-md ${errors.price ? 'border-red-500' : 'border-gray-300'}`}
                            >
                            </input>
                            {errors.price && (
                                <p className="text-red-500 text-sm mt-1"> {errors.price.message} </p>
                            )}
                        </>
                    ) : (
                        <p className="text-xl font-semibold text-gray-800 py-2 px-4"> {formValues.price}</p>
                    )}
                </div>
            </form>
        </div>
    )

}
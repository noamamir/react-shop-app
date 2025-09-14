import * as React from "react";
import {useItemStore} from "../../stores/itemsStore.ts";
import PlusIcon from "@mui/icons-material/Add"
import SearchIcon from '@mui/icons-material/Search'
import {useCallback, useEffect, useMemo} from "react";
import {ItemListPreview} from "./item-list-preview.tsx";

const ItemList = () => {
    const {items, selectedItem, setSelectedItem, setIsAddingNewItem} = useItemStore()
    const [searchValue, setSearchValue] = React.useState("");
    const [sortBy, setSortBy] = React.useState("");
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 5;

    // searched and sorted items
    const getSearchedAndSortedItems = useMemo(() => {
        return items.filter((item) => {
            const searchLower = searchValue.toLowerCase();
            return item.name.toLowerCase().includes(searchLower) || item.description.toLowerCase().includes(searchLower);
        }).sort((a, b) => {
            if (sortBy === 'price') {
                return a.price - b.price;
            } else {
                return new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime();
            }
        })
    }, [items, searchValue, sortBy]);
    // pagination.
    const totalPages = useMemo(() => {
        return Math.ceil(getSearchedAndSortedItems.length / itemsPerPage);
    }, [getSearchedAndSortedItems]);

    const currentPageItems = useMemo(() => {

        return getSearchedAndSortedItems.slice(
            (currentPage - 1 ) * itemsPerPage,
            currentPage * itemsPerPage);
    }, [currentPage, getSearchedAndSortedItems]);

    const handleAddItem = useCallback(() => {
        setIsAddingNewItem(true);
    }, [setIsAddingNewItem]);

    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    }, []);


    const handleSortChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        setSortBy(e.target.value);
    }, []);

    const handlePreviousPage = useCallback(() => {
        setCurrentPage(p => Math.max(1, p -1));
    }, []);

    const handleNextPage = useCallback(() => {
        setCurrentPage(p => Math.min(totalPages, p + 1));
    }, [totalPages]);

    // set current page to 1 when initiating, also when searching or sorting new product
    useEffect(() => {
        setCurrentPage(1);
    }, [sortBy, getSearchedAndSortedItems])

    return (
        <>
            <div className="h-full border-2 ">
                <div className="items-list-grid">
                    <div className="h-full w-full flex justify-items-start align-middle gap-4">
                        <button
                            className="add-button bg-green-600 text-white rounded-md flex items-center font-medium px-4 py-2"
                            onClick={handleAddItem}>
                            <PlusIcon className="w-5 h-5"></PlusIcon>
                            Add
                        </button>
                        <div className='flex relative'>
                            <SearchIcon className="absolute left-0 top-1/4 w-5 h-5"></SearchIcon>
                            <input
                                type="text"
                                placeholder="Search by name or description..."
                                value={searchValue}
                                onChange={handleSearchChange}
                                className="w-80 py-2 px-6 border border-gray-300 rounded-md"
                            />
                        </div>
                        <span className='self-center'> Sort By</span>
                        <select value={sortBy} onChange={handleSortChange}
                                className="rounded-md py-2 px-4 border border-gray-300">

                            <option value='date'> Date</option>
                            <option value='price'> Price</option>
                        </select>


                    </div>
                    <div className="space-y-3">
                        {currentPageItems.map((item) => (
                           <ItemListPreview item={item} isSelected={selectedItem?.id === item.id} />
                        ))}
                    </div>
                    <div className="flex justify-center items-center gap-3">
                        <button onClick={handlePreviousPage} disabled={currentPage === 1}
                                className="px-4 py-2 bg-white rounded-md border border-b-gray-300 disabled:opacity-50 font-medium">
                        Previous
                        </button>
                        <span> Page {currentPage} of {totalPages}</span>
                        <button onClick={handleNextPage} disabled={currentPage === totalPages}
                                className="px-4 py-2 bg-white rounded-md border border-b-gray-300 disabled:opacity-50 font-medium">
                        Next
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}


export default ItemList
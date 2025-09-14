import Button from '@mui/material/Button';
import Searchbar from "../searchbar/searchbar.tsx";
import {FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent} from "@mui/material";
import * as React from "react";
import './index.css'



const ItemsFunctionBar = () => {
    return (
        <>
            <div className="h-full w-full flex justify-items-start align-middle ">
                <Button className="add-button"> + Add</Button>
                <Searchbar/>
                <div className="flex ml-2 align-middle">
                    <span className='self-center'> Sort By</span>
                    <SelectSort></SelectSort>
                </div>
            </div>
        </>
    )
}


function SelectSort() {
    const [age, setAge] = React.useState('');

    const handleChange = (event: SelectChangeEvent) => {
        setAge(event.target.value);
    };

    return (
        <FormControl sx={{m: 1, minWidth: 120}} size="small" className="flex ml-2">
            <InputLabel id="demo-select-small-label">Sort</InputLabel>
            <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={age}
                label="Age"
                onChange={handleChange}
            >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
            </Select>
        </FormControl>
    );
}

export default ItemsFunctionBar



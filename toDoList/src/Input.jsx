import React from 'react';
import {useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import Button from 'react-bootstrap/Button'

function Input() {

    const [list, setList] = useState([]);
    const [newItem, setNewItem] = useState("");

    function addToList(item) {
        setList([...list, item]);
    }

    function deleteFromList() {
        setList([...list.slice(1)]);
    }

    return (
        <>
            <input type="text" placeholder={"Add to ToDoList"} value={newItem} onChange={(e) => setNewItem(e.target.value)}/>
            <Button variant="primary" onClick={() => addToList(newItem)}>Add</Button>
            <Button variant="danger" onClick={() => deleteFromList([])}>Delete</Button>
            <ul>
                {list.map((item, index) =>
                <li key={index}>{item}</li>)}
            </ul>
        </>
    )
}

export default Input;
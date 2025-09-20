import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../features/dashboardSlice";
import Widget from "./Widget";

export default function Category({ category, search }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!name || !text) return;
    dispatch(
      addWidget({
        categoryId: category.id,
        widget: { id: Date.now().toString(), name, text },
      })
    );
    setName("");
    setText("");
  };

  return (
    <div className="category">
      <h2>{category.name}</h2>

      <div className="widgets">
        {category.widgets
          .filter(w => w.name.toLowerCase().includes(search.toLowerCase()))
          .map(w => (
            <Widget key={w.id} widget={w} categoryId={category.id} />
          ))}
      </div>

      <div className="add-widget">
        <input
          placeholder="Widget Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Widget Text"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button onClick={handleAdd}>+ Add Widget</button>
      </div>
    </div>
  );
}

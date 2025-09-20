import React from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../features/dashboardSlice";

export default function Widget({ widget, categoryId }) {
  const dispatch = useDispatch();

  return (
    <div className="widget">
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
      <button
        className="remove-btn"
        onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}
      >
        ❌
      </button>
    </div>
  );
}

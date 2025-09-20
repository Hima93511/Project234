import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../features/dashboardSlice";
import Category from "./Category";

export default function Dashboard() {
  const { categories, search } = useSelector(state => state.dashboard);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Dynamic Dashboard</h1>
      <input
        placeholder="Search Widgets..."
        value={search}
        onChange={e => dispatch(setSearch(e.target.value))}
      />

      {categories.map(c => (
        <Category key={c.id} category={c} search={search} />
      ))}
    </div>
  );
}

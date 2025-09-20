import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: [
    {
      id: "c1",
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: "w1", name: "Widget 1", text: "Random text 1" },
        { id: "w2", name: "Widget 2", text: "Random text 2" },
      ],
    },
  ],
  search: "",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      const category = state.categories.find(c => c.id === categoryId);
      if (category) category.widgets.push(widget);
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(c => c.id === categoryId);
      if (category)
        category.widgets = category.widgets.filter(w => w.id !== widgetId);
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { addWidget, removeWidget, setSearch } = dashboardSlice.actions;
export default dashboardSlice.reducer;

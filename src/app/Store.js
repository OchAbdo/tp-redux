import { configureStore } from "@reduxjs/toolkit";
import inventoryReducer from "../../src/features/Inventory";

const store = configureStore({
    reducer: {
        inventory: inventoryReducer,
    },
});
export default store;
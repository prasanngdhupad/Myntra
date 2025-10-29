import { createSlice, nanoid } from "@reduxjs/toolkit";
const initialState = {
  List: [],
  addedItems: 0,
};

const myntraSlice = createSlice({
  name: "myntra",
  initialState,
  reducers: {
    addItem: (state, actions) => {
      const { id } = actions.payload;
      const exist = state.List.some((item) => item.id === id);
      if (!exist) {
        state.List = [...state.List, actions.payload];
        state.addedItems++;
      }
    },
    deleteItem: (state, actions) => {
      state.List = state.List.filter((item) => item.id != actions.payload);
      state.addedItems--;
    },
    incrementQuantity:(state,actions)=>{
      const {id}=actions.payload
      state.List.map((item)=>{
        if(item.id===id){
          if(item.quantity<5){
            item.quantity++;
          }
        }
      })
    },
    decrementQuantity:(state,actions)=>{
      const {id}=actions.payload
      state.List.map((item)=>{
        if(item.id===id){
          if(item.quantity>1){
            item.quantity--;
          }
        }
      })
    }
  },
});

export const { addItem, deleteItem,incrementQuantity ,decrementQuantity} = myntraSlice.actions;
export default myntraSlice.reducer;

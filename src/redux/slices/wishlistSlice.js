import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:'wishlist',
    initialState:[],
    reducers:{

        addToTheWishlist:(state,action)=>{

            state.push(action.payload)

        },
        removeWishlist:( state,action)=>{
          return   state.filter(pro=>pro.id!=action.payload)



        }

    }
})

export const {addToTheWishlist,removeWishlist}=wishlistSlice.actions

export default wishlistSlice.reducer

// {actions:{addToTheWishlist:()=>return {type:'wishlist/addToTheWishlist'},removeWishlist:()=>{return type:'wishlist/addToTheWishlist'}},reducer:()=>{}}
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchProduct = createAsyncThunk('products/fetchProduct', async () => {

    const result = await axios.get('https://dummyjson.com/products')
    localStorage.setItem("allproducts",JSON.stringify(result.data.products))
    return result.data.products
    //{type:'products/fetchProduct/pending'}
    //{type:'products/fetchProduct/fullfiled',payload:}
    //{type:'products/fetchProduct/rejected'}


})

const productSlice = createSlice({
    name: "products",
    initialState: {
        loading: false,
        products: [],
        error: "",
        dummyProducts:[]
    },
    reducers: {

        searchProduct: (state, action) => {
          state.products=  state.dummyProducts.filter(item => item.title.toLowerCase().includes(action.payload))
        }




    },
    extraReducers: (builder) => {

        builder.addCase(fetchProduct.fulfilled, (state, action) => {

            state.loading = false
            state.products = action.payload
            state.dummyProducts=action.payload
            state.error = ""

        })
        builder.addCase(fetchProduct.pending, (state, action) => {

            state.loading = true
            state.products = []
            state.error = ""

        })
        builder.addCase(fetchProduct.rejected, (state, action) => {

            state.loading = false
            state.products = []
            state.error = "API call failed..please try after some times"

        })
    }
})
export const {searchProduct}=productSlice.actions

export default productSlice.reducer


import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk to fetch products

export const fetchProducts = createAsyncThunk('products/fetchProducts',async(_,{rejectWithValue}) => {
   try {
     const response = await axios.get('https://fakestoreapi.com/products')
    return response.data
    
   } catch (err) {
    console.log(err)
     /* Axios attaches response data & status when the server answered.
         For network errors (no response) we fall back to err.message. */

         if(err.response?.data){
            return rejectWithValue({
                message:err.response.data.message || 'Server error',
                status: err.response.status
            })
         }
          return rejectWithValue({message:err.message || 'network error'})
       
    
   }
   
})



const productSlice = createSlice({
    name:'products',
    initialState:{
        items: [],
        status:'idle',
        error:null,
        searchTerm:'',
        sortBy:'default'
    },
    reducers:{
        setSearchTerm(state,action){
            state.searchTerm = action.payload
        },
        setSortBy(state,action){
            state.sortBy = action.payload
        }
    },
    extraReducers: builder => {
        builder
        .addCase(fetchProducts.pending, state => {
            state.status = 'loading'
        })
        .addCase(fetchProducts.fulfilled,(state,action) =>{
            state.status = 'success';
            state.items = action.payload
        })
        .addCase(fetchProducts.rejected,(state,action) =>{
            state.status = 'failed';
            state.error =  action.payload ?? {message:action.error.message}
        })
    }
})

//memoized selectors using createselector

//base selectors

const selectItems = (state) => state.products.items
const selectSearchItem = (state) => state.products.searchTerm
const selectSortBy = (state) => state.products.sortBy

// Derived selector – runs only when items *or* searchTerm change
export const selectFilteredProducts =
 createSelector([selectItems,selectSearchItem,selectSortBy],
    (items,term,sortby) => { let result = [...items]
        console.log(items)
        if(term !== ''){
            result.filter((item) => item.title.toLowerCase().includes(term.toLowerCase()))
        }
        if(sortby === 'LowToHigh'){
            result.sort((a,b) => a.price - b.price)
        } else if(sortby === 'HighToLow'){
            result.sort((a,b) => b.price - a.price)
        }
        return result 
     }
)

export const {setSearchTerm,setSortBy} = productSlice.actions

export default productSlice.reducer
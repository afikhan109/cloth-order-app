import { Form } from "react-bootstrap";
import { useDispatch,useSelector } from "react-redux";
import { setSearchTerm } from "../features/products/ProductsSlice";

export default function SearchBar(){
    const dispatch = useDispatch()
    const term  = useSelector((s) => s.products.searchTerm)

    return (
        <>
        <h1>Search</h1>
    <input type="text" value={term} onChange={(e) => dispatch(setSearchTerm(e.target.value))} />
    </>
    )
}
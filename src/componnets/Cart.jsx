import { useSelector,useDispatch } from "react-redux";
import { removeFromCart,clearCart } from "../features/cart/cartSlice";
import { Table,Button,Container } from "react-bootstrap";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items)

  const total = items.reduce((acc,curr) => acc + curr.quantity * curr.price,0 ).toFixed(2)
  return (
    <Container className="mt-5">
        <h2>Shopping Cart</h2>
        {items.length === 0 ? (
            <p>Your cart is empty </p>
        ):(
           <>
           <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {items.map(item => ( <tr key={item.id}>
                    <td>{item.title}</td>
                     <td>{item.price}</td>
                      <td>{item.quantity}</td>
                       <td>{(item.price * item.quantity).toFixed(2)}</td>
                       <td>
                        <Button variant="danger" size="sm" onClick={() => dispatch(removeFromCart(item.id))}>
           
Remove
                        </Button>
                       </td>
                </tr>))}
               
            </tbody>
            
            </Table> 
            <h4>Total: {total}</h4>
               <Button variant="secondary" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </Button>
           </> 

        )}
    </Container>
  )
}

export default Cart
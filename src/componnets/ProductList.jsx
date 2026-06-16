import React, { useEffect,useState,useRef,useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts,selectFilteredProducts } from '../features/products/ProductsSlice';
import { addToCart } from '../features/cart/cartSlice';
import { Card, Button, Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import SearchBar from './SearchBar';
 import { setSortBy } from '../features/products/ProductsSlice'; // Add this import


const ProductList = () => {
  const [visibleCount,setVisibleCount] = useState(2)
  
  const observer = useRef()

    const dispatch = useDispatch()
    const {status,error} = useSelector(state => state.products)
    const items =  useSelector(selectFilteredProducts)
    const visibleItems = items.slice(0, visibleCount);
 

    useEffect(() => {
        if(status === 'idle'){
            dispatch(fetchProducts())
        }
    },[status,dispatch])




const lastProductRef = useCallback((node) => {
  if (observer.current) observer.current.disconnect();
  console.log("Observing node:", node);
  observer.current = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setVisibleCount((prev) => Math.min(prev + 6, items.length));
    }
  }) // preload earlier);

  if (node) observer.current.observe(node);
}, [items.length]);


      if(status === 'loading'){
        return (
            <Container className='text-center mt-5'>
                <Spinner animation='border'/>
            </Container>
        )
    }

    if(status === 'failed'){
        return (
      <Container className="mt-5">
        <Alert variant="danger">Error: {error.message}</Alert>
      </Container>
        )
    }


     return (
    <Container className="mt-5" style={{ minHeight: '150vh' }}>
      <SearchBar/>
<Container className="d-flex justify-content-end mb-3">
  <select
    className="form-select w-auto"
    onChange={(e) => dispatch(setSortBy(e.target.value))}
  >
    <option value="default">Sort By</option>
    <option value="LowToHigh">Price: Low to High</option>
     <option value="HighToLow">Price: High to Low</option>
  </select>
</Container>

      <Row>
        {visibleItems.map((product,index) => (
          <Col key={product.id} sm={18} md={8} lg={6} className="mb-4"ref={index === visibleItems.length - 1 ? lastProductRef : null}
  style={index === visibleItems.length - 1 ? { border: '2px dashed red' } : {}}>
            <Card>
              <Card.Img variant="top" src={product.image} height="200" style={{ objectFit: 'contain' }} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>₹{product.price}</Card.Text>
                <Button variant="primary" onClick={() => dispatch(addToCart(product))}>
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
          {visibleCount < items.length && (
  <div className="text-center my-4">
    <Spinner animation="border" />
  </div>
)}
    </Container>
  );


}

export default ProductList
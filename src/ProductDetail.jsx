import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { IoArrowBackSharp, IoArrowForwardSharp } from 'react-icons/io5';
import axios from 'axios';
import NotFound from './NotFound';
import Loading from './Loading';
import Button from './Button';

function getRandomHexColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

export default function ProductDetail({ onCartChange }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const randomBgColor = useMemo(() => getRandomHexColor(), [id]);

  const currentId = parseInt(id, 10);

  const { prevId, nextId } = useMemo(() => {
    if (!allProducts.length) return { prevId: null, nextId: null };
    
    const currentIndex = allProducts.findIndex(p => p.id === currentId);
    if (currentIndex === -1) return { prevId: null, nextId: null };
    
    const prevId = currentIndex > 0 ? allProducts[currentIndex - 1].id : null;
    const nextId = currentIndex < allProducts.length - 1 ? allProducts[currentIndex + 1].id : null;
    
    return { prevId, nextId };
  }, [allProducts, currentId]);

  const handleQuantityChange = (event) => {
    const value = Math.max(1, parseInt(event.target.value, 10) || 1);
    setQuantity(value);
  };

  const handleAddToCart = () => {
    if (!product) {
      console.warn("Cannot add to cart: Product data not loaded.");
      return;
    }

    if (onCartChange) {
      onCartChange({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: quantity
      });
      alert(`${quantity} of ${product.title} added to cart!`);
    } else {
      console.warn("onCartChange prop is not provided to ProductDetail.");
      alert(`${quantity} of ${product.title} selected, but cart functionality is not connected.`);
    }
  };

  const handlePrevProduct = () => {
    if (prevId) {
      navigate(`/product/${prevId}`);
    }
  };

  const handleNextProduct = () => {
    if (nextId) {
      navigate(`/product/${nextId}`);
    }
  };

  useEffect(() => {
    document.body.classList.add('bg-yellow-100');
    document.body.classList.add('min-h-screen');
    
    const source = axios.CancelToken.source();

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setQuantity(1);

      try {
        const allProductsResponse = await axios.get('https://dummyjson.com/products', {
          cancelToken: source.token
        });
        setAllProducts(allProductsResponse.data.products || []);

        const productResponse = await axios.get(`https://dummyjson.com/products/${id}`, {
          cancelToken: source.token
        });
        setProduct(productResponse.data);
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log('Request cancelled:', err.message);
        } else {
          setError(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      document.body.classList.remove('bg-yellow-100');
      document.body.classList.remove('min-h-screen');
      source.cancel('ProductDetail component unmounted or ID changed');
    };
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft' && prevId) {
        handlePrevProduct();
      } else if (event.key === 'ArrowRight' && nextId) {
        handleNextProduct();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [prevId, nextId]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div>Error loading product: {error.message}</div>;
  }

  if (!product) {
    return <NotFound />;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to Products
        </Link>
        
        <div className="flex gap-4">
          <button
            onClick={handlePrevProduct}
            disabled={!prevId}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
              prevId 
                ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={prevId ? `Go to Product ${prevId}` : 'No previous product'}
          >
            <IoArrowBackSharp className="mr-2" size={16} />
            Previous
          </button>
          
          <button
            onClick={handleNextProduct}
            disabled={!nextId}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
              nextId 
                ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={nextId ? `Go to Product ${nextId}` : 'No next product'}
          >
            Next
            <IoArrowForwardSharp className="ml-2" size={16} />
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="shadow-lg h-auto object-cover rounded"
            />
          </div>
          
          <div>
            <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-xl font-bold text-green-600 mb-4">${product.price}</p>
            
            <div className="mb-4">
              <label htmlFor="quantity" className="block text-sm font-medium mb-1">
                Quantity:
              </label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={handleQuantityChange}
                className="border rounded px-3 py-1 w-20"
              />
            </div>
            
            <Button onClick={handleAddToCart}>
              Add to Cart
            </Button>

            {/* Product Counter Info */}
            <div className="mt-4 text-sm text-gray-600">
              Product {allProducts.findIndex(p => p.id === currentId) + 1} of {allProducts.length}
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
}

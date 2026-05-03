import { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = 'sh.';
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(true);
  const [cartItems, setCartItems] = useState({});
  const navigate = useNavigate()
  const [token, setToken] = useState(null); // Added missing token state

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error('Select Product size');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
    if(token) {
      try {
        await axios.post('http://localhost:7000/api/cart/add',{itemId,size},{headers: {token}})
      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
    }
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    setCartItems(prevCartItems => {
        const updatedCart = { ...prevCartItems };

        if (quantity <= 0) {
            delete updatedCart[itemId][size];
            if (Object.keys(updatedCart[itemId]).length === 0) {
                delete updatedCart[itemId];
            }
        } else {
            updatedCart[itemId][size] = quantity;
        }

        return updatedCart;
    });

    if (token) {
        try {
            await axios.post(
                'http://localhost:7000/api/cart/update',
                { itemId, size, quantity },
                { headers: {token} }
            );
        } catch (error) {
            console.error('Error updating quantity:', error);
            toast.error(error.response?.data?.message || error.message);
        }
    }
};

      


  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
    return totalAmount;
  };
  
  const getUserCart = async () => {

    try {
        const response = await axios.post(
            'http://localhost:7000/api/cart/get',
            {},
            { headers: {token} }
        );
        if (response.data.success) {
            setCartItems(response.data.cartData);
        } else {
            toast.error(response.data.message);
        }
    } catch (error) {
        console.error('Error fetching user cart:', error);
        toast.error(error.response?.data?.message || error.message);
    }
};

useEffect(() => {
    if (!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
      getUserCart(localStorage.getItem('token'));
    }
}, [token]);


  const getProductsData = async () => {
    // if (!token) {
    //   console.warn('No token found, skipping product fetch.');
    //   return;
    // }

    try {
      const response = await axios.get('http://localhost:7000/api/product/list');
      if (response.data.success) {
        setProducts(response.data.products);
        console.log('Fetched products:', response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(error.response?.data?.message || error.message);
    }
  };
  useEffect(() => {
    getProductsData()
   
  }, []);

  useEffect(() => {
    if(!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
      getUserCart(localStorage.getItem('token'))
    }
  }, []);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    getProductsData,
    token,
    setToken,
    navigate,
    getUserCart
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;

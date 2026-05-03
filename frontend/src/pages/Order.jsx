import React, { useContext,useState,useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import axios from 'axios'

const Orders = () => {
  const { token, currency } = useContext(ShopContext);
  const [orderData,setOrderData] = useState([])

  const loadOrderData = async()=> {
    try {
      if(!token) {
        return null
      }
      const response = await axios.post('http://localhost:7000/api/order/userorders',{},{headers:{token}})
      if(response.data.success) {
        let allOrdersItem = []
        response.data.orders.map((order)=>{
          order.items.map((item)=> {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymenyMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })

        })
        setOrderData(allOrdersItem.reverse())

      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=> {
    loadOrderData()

  },[token])

  return (
    <div className='border-t pt-16'>
      <div className="text-2xl">
        <Title text1={"MY"} text2={'ORDERS'} />
      </div>
      <div>
        {orderData?.length > 0 ? (
          orderData.slice(1, 4).map((item, index) => (
            <div key={item._id || index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div className="flex items-start text-sm gap-6">
                <img className='w-16 sm:w-20' src={item.image[0] || ""} alt={item.name} />
                <div>
                  <p className='sm:text-base font-medium'>{item.name}</p>
                  <div className='flex items-center gap-3 mt-2 text-base text-gray-700'>
                    <p className='text-lg'>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-2'>Date: <span className='text-primary-400'>{new Date(item.date).toDateString()}</span></p>
                  <p className='mt-2'>Payment: <span className='text-primary-400'>{item.paymentMethod}</span></p>

                </div>
              </div>
              <div className="md:w-1/2 flex justify-between">
                <div className="flex items-center gap-2">
                  <p className='w-2 h-2 rounded-full bg-green-500'></p>
                  <p className='text-sm md:text-base'>{item.status}</p>
                </div>
                <button onClick={loadOrderData} className='border px-4 py-2 text-sm font-medium rounded-sm hover:bg-gray-200 transition-all'>
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 mt-6">No orders found.</p>
        )}
      </div>
    </div>
  );
}

export default Orders;

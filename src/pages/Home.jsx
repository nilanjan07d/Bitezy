import React, { useContext } from 'react';
import Nav from '../components/Nav';
import Categories from '../Category';
import Card from '../components/Card';
import { food_items } from '../food';
import { dataContext } from '../context/UserContext';
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

function Home() {
  const { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

  // Filter food by category
  function filter(categoryKey) {
    if (categoryKey === "all") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(item => item.food_category === categoryKey);
      setCate(newList);
    }
  }

  // Redux cart items
  const items = useSelector(state => state.cart);

  // Price calculations
  const subtotal = items.reduce((total, item) => total + item.qty * item.price, 0);
  const deliveryFee = 20;
  const taxes = subtotal * 0.5 / 100;
  const total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className='bg-gray-600 w-full min-h-screen'>

      {/* App Name */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
               bg-gradient-to-r from-red-400 to-yellow-500 
               text-center py-6 drop-shadow-lg tracking-widest">
  Bitezy
</h1>
<p className="text-lg md:text-xl text-gray-200 text-center font-medium -mt-2">
  Order · Eat · Enjoy
</p>

      {/* Navigation Bar */}
      <Nav />

      {/* Categories */}
      {!input && (
        <div className='flex flex-wrap justify-center items-center gap-6 w-full p-4'>
          {Categories.map((item) => (
            <div
              key={item.id}
              className='w-[140px] h-[150px] bg-white flex flex-col items-center justify-center gap-3
                text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-red-200
                cursor-pointer transition-all duration-200'
              onClick={() => filter(item.key)}
            >
              {item.icon}
              {item.name}
            </div>
          ))}
        </div>
      )}

      {/* Food cards */}
      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8'>
        {cate.length > 1 ? cate.map((item) => (
          <Card
            key={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type}
          />
        )) :
          <div className='mt-10 text-red-500 text-lg font-semibold p-5'>No Dish Found</div>
        }
      </div>

      {/* Cart sidebar */}
      <div
        className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all 
          duration-500 flex flex-col items-center overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className='w-full flex justify-between items-center'>
          <span className='text-red-400 text-[18px] font-semibold'>Order Items</span>
          <RxCross2
            className='text-red-400 text-[18px] font-semibold w-[30px] h-[30px] cursor-pointer hover:text-gray-600'
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            {/* Cart Items */}
            <div className='w-full mt-9 flex flex-col gap-8'>
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            {/* Bill Section */}
            <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-4 p-8'>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
                <span className='text-red-400 font-semibold text-lg'>Rs {subtotal}/-</span>
              </div>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
                <span className='text-red-400 font-semibold text-lg'>Rs {deliveryFee}/-</span>
              </div>
              <div className='w-full flex justify-between items-center'>
                <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
                <span className='text-red-400 font-semibold text-lg'>Rs {taxes}/-</span>
              </div>
            </div>

            {/* Total */}
            <div className='w-full flex justify-between items-center mt-4 p-9'>
              <span className='text-lg text-gray-600 font-semibold'>Total</span>
              <span className='text-red-400 font-semibold text-2xl'>Rs {total}/-</span>
            </div>

            <button className="w-[90%] py-3 mt-4 bg-red-500 text-white text-lg font-semibold rounded-lg 
             shadow-md hover:bg-red-400 transition-all duration-300"
              onClick={() => toast.success("Order Placed")}>Place Order</button>
          </>
        ) : (
          <div className="mt-10 text-red-500 text-lg font-semibold p-5">Empty Cart</div>
        )}
      </div>
    </div>
  );
}

export default Home;

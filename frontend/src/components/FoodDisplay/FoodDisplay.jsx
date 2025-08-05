import React, { useContext, useEffect } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category, setCategory }) => {
  const { food_list } = useContext(StoreContext);

  const filteredList = food_list.filter(
    (item) => category === 'All' || item.category === category
  );

  // برگرداندن به All اگر دسته انتخابی خالی باشد
  useEffect(() => {
    if (filteredList.length === 0 && category !== 'All') {
      setCategory('All');
    }
  }, [filteredList, category, setCategory]);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {filteredList.map((item, index) => (
          <FoodItem
            key={index}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;

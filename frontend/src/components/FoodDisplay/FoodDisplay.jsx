// FoodDisplay.js
import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category, searchQuery }) => {
    const { food_list } = useContext(StoreContext)

    const filteredFoodList = food_list.filter(item => {
        const matchCategory = category === "All" || item.category.toLowerCase().includes(category.toLowerCase());
        const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch && item.stock > 0;
    });

    return (
        <div className='food-display' id='food-display'>
            <h2>Top dishes</h2>
            <div className="food-display-list">
                {filteredFoodList.map((item, index) => (
                    <FoodItem
                        key={index}
                        id={item._id}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                        stock={item.stock}
                    />
                ))}
            </div>
        </div>
    );
};

export default FoodDisplay;
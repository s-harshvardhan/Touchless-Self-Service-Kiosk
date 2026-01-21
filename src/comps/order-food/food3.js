import '../../styles/common.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchFoodItemsFromFirestore } from '../../firestoreUtils'; // Import utility functions

function Food3() {
    const navigate = useNavigate();
    const [showToast, setShowToast] = useState(false);
    const [activeTab, setActiveTab] = useState('BURGERS'); // Track the active tab
    const [selectedItems, setSelectedItems] = useState([]); // State to track selected items
    const [foodItems, setFoodItems] = useState({ BURGERS: [], BREAKFAST: [], DRINKS: [], DESSERT: [] }); // State to store food items

    // Fetch food items from Firestore on component mount
    useEffect(() => {
        const initializeFoodItems = async () => {
            let foodData = await fetchFoodItemsFromFirestore(); // Fetch food items from Firestore

            // If no data exists, add food items to Firestore and fetch again
            // if (Object.keys(foodData).length === 0) {
            //     await addFoodItemsToFirestore(); // Add default food items to Firestore
            //     foodData = await fetchFoodItemsFromFirestore(); // Fetch the newly added data
            // }

            setFoodItems(foodData); // Update the state with the fetched food items
        };

        initializeFoodItems();
    }, []); // Empty dependency array ensures this runs once on component mount

    const handleCompleteClick = () => {
        // Save selected items to localStorage
        localStorage.setItem('selectedItems', JSON.stringify(selectedItems));
        navigate('/order-food-5');
    };

    const handleClick1 = () => {
        navigate('/order-food-2');
    };

    const handleClick3 = () => {
        navigate('/');
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    // Function to handle item click and show toast notification
    const handleItemClick = (item) => {
        setShowToast(true);
        // Store only the name and price
        const selectedItem = { name: item.name, price: item.price };
        setSelectedItems([...selectedItems, selectedItem]); // Add clicked item to the list

        setTimeout(() => {
            setShowToast(false);
        }, 2000);
    };

    // Function to change active tab
    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>ORDER FOOD</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center main-food-bg'>
                <div className='col-2 pe-3 text-start'>
                    <div onClick={handleClick1} className='row btn btn-lg btn-danger w-75 mb-4 food-menu-tab'>
                        BACK
                    </div>
                    <div className='row disabled btn btn-lg btn-warning w-75 mb-4 food-menu-tab'>
                        VOUCHER
                    </div>
                    <div className='row disabled btn btn-lg btn-dark w-100 mb-4 food-menu-tab border border-5 border-white'>
                        YOUR ORDER
                    </div>
                    <div onClick={handleClick3} className='row btn btn-lg btn-danger w-75 mb-4 food-menu-tab'>
                        CANCEL
                    </div>
                    <div onClick={handleCompleteClick} className='row btn btn-lg btn-success w-75 mb-4 food-menu-tab'>
                        COMPLETE
                    </div>
                </div>
                <div className='col-10'>
                    <div className='row mb-2'>
                        <nav className="nav nav-pills nav-justified">
                            <button
                                className={`nav-link ${activeTab === 'BURGERS' ? 'active' : ''}`}
                                onClick={() => handleTabClick('BURGERS')}
                            >
                                <span className="fs-1 material-symbols-outlined">
                                    lunch_dining
                                </span>
                                <div>BURGERS</div>
                            </button>
                            <button
                                className={`nav-link ${activeTab === 'BREAKFAST' ? 'active' : ''}`}
                                onClick={() => handleTabClick('BREAKFAST')}
                            >
                                <span className="fs-1 material-symbols-outlined">
                                    bakery_dining
                                </span>
                                <div>BREAKFAST</div>
                            </button>
                            <button
                                className={`nav-link ${activeTab === 'DRINKS' ? 'active' : ''}`}
                                onClick={() => handleTabClick('DRINKS')}
                            >
                                <span className="fs-1 material-symbols-outlined">
                                    local_cafe
                                </span>
                                <div>DRINKS</div>
                            </button>
                            <button
                                className={`nav-link ${activeTab === 'DESSERT' ? 'active' : ''}`}
                                onClick={() => handleTabClick('DESSERT')}
                            >
                                <span className="fs-1 material-symbols-outlined">
                                    cake
                                </span>
                                <div>DESSERT</div>
                            </button>
                        </nav>
                    </div>
                    <div className='row text-center justify-content-center align-items-center position-relative'>
                        <div id="carouselExample" className="carousel slide">
                            <div className="carousel-inner p-5">
                                <div className="carousel-item active ps-5 pe-5">
                                    <div className='container'>
                                        <div className='row'>
                                            {/* First set of 3 food items */}
                                            {foodItems[activeTab] && foodItems[activeTab].slice(0, 3).map((item, index) => (
                                                <div key={index} className='col-4'>
                                                    <div onClick={() => handleItemClick(item)} className='food-item btn btn-dark btn-lg row m-2'>
                                                        <div className='col align-items-baseline'>
                                                            <img className='w-100' src={item.img} alt={item.name}></img>
                                                            <div>{item.name}</div>
                                                            <div>Price: {item.price}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="carousel-item ps-5 pe-5">
                                    <div className='container'>
                                        <div className='row'>
                                            {/* Second set of 3 food items */}
                                            {foodItems[activeTab] && foodItems[activeTab].slice(3, 6).map((item, index) => (
                                                <div key={index} className='col-4'>
                                                    <div onClick={() => handleItemClick(item)} className='food-item btn btn-dark btn-lg row m-2'>
                                                        <img className='w-100' src={item.img} alt={item.name}></img>
                                                        <div>{item.name}</div>
                                                        <div>Price: {item.price}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            <div className="position-absolute top-50 start-50 p-3" style={{ zIndex: 11 }}>
                <div id="toast" className={`toast ${showToast ? 'show' : 'hide'}`} role="alert" aria-live="assertive" aria-atomic="true">
                    <div className="toast-body">
                        Item added!
                    </div>
                </div>
            </div>

            <div className='row app-footer'>
                <div onClick={handleHomeClick} type="button" className='app-footer-text col-6 border-end border-2'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">
                        home
                    </span>
                    home
                </div>
                <div type="button" className='app-footer-text col-6'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">
                        hearing_aid
                    </span>
                    <span className='app-footer-text'>accessibility</span>
                </div>
            </div>
        </div>
    );
}

export default Food3;

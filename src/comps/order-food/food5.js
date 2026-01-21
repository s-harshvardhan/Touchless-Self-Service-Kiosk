import '../../styles/common.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../firebaseConfig'; // Import Firebase config
import { collection, addDoc } from "firebase/firestore"; // Firestore methods

function Food5() {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const [selectedItems, setSelectedItems] = useState([]); // State to store selected items
    const [total, setTotal] = useState(0); // State to track total price

    // Handle click to place the order
    const handleClick2 = async () => {
        const orderType = localStorage.getItem('orderType'); // Get the order type (EAT-IN/TAKE-AWAY)
        const orderNumber = Math.floor(100 + Math.random() * 900); // Generate random three-digit order number

        // Create order data
        const orderData = {
            orderType,
            items: selectedItems,
            total,
            orderNumber,
            timestamp: new Date() // Track when the order was placed
        };

        try {
            // Save the order to Firestore
            await addDoc(collection(db, 'orders'), orderData);

            // Store the order number in localStorage to display in Food6
            localStorage.setItem('orderNumber', orderNumber);

            // Navigate to order confirmation page (Food6)
            navigate('/order-food-6');
        } catch (error) {
            console.error('Error placing order: ', error);
        }
    };

    const handleClick1 = () => {
        navigate('/order-food-3'); // Navigate back to add more items
    };

    const handleHomeClick = () => {
        navigate('/'); // Navigate to home
    };

    // Function to handle item removal
    const handleRemoveItem = (indexToRemove) => {
        const updatedItems = selectedItems.filter((_, index) => index !== indexToRemove);
        setSelectedItems(updatedItems);
        localStorage.setItem('selectedItems', JSON.stringify(updatedItems)); // Update localStorage
    };

    // Load selected items from localStorage and calculate total
    useEffect(() => {
        const items = localStorage.getItem('selectedItems');
        if (items) {
            const parsedItems = JSON.parse(items);
            setSelectedItems(parsedItems);

            // Calculate total price
            const totalPrice = parsedItems.reduce((sum, item) => {
                return sum + parseFloat(item.price.replace('GBP', '').trim());
            }, 0).toFixed(2);

            setTotal(totalPrice);
        }
    }, []);

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>ORDER FOOD</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center main-food-bg'>
                <div className='col'>
                    <div className='p-4'>
                        <ul className="list-group list-group-flush">
                            {selectedItems.length > 0 ? (
                                selectedItems.map((item, index) => (
                                    <li key={index} className="list-group-item p-2 m-1">
                                        {`${item.name} x 1 ......................................... GBP ${parseFloat(item.price.replace('GBP', '').trim()).toFixed(2)}`}
                                        <span className='btn btn-sm btn-danger ms-4' onClick={() => handleRemoveItem(index)}>
                                            remove
                                        </span>
                                    </li>
                                ))
                            ) : (
                                <li className="list-group-item p-2 m-1">No items selected yet.</li>
                            )}
                            <li className="list-group-item p-2 m-1 fw-bold">
                                TOTAL ......................................... GBP {total}
                            </li>
                        </ul>
                    </div>
                    <div className='mb-4'>
                        <div onClick={handleClick1} className='btn btn-lg fw-bolder btn-dark w-25 m-1'>ADD MORE ITEMS</div>
                        <div
                            onClick={handleClick2}
                            className={`btn btn-lg fw-bolder btn-success w-50 m-1 ${selectedItems.length === 0 ? 'disabled' : ''}`} // Disable button if no items
                            disabled={selectedItems.length === 0}
                        >
                            PLACE ORDER
                        </div>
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

export default Food5;

// firestoreUtils.js
import { collection, getDocs, doc, setDoc, addDoc } from "firebase/firestore"; 
import { db } from './firebaseConfig'; // Import your Firebase config

// Function to add food items to Firestore
export const addFoodItemsToFirestore = async () => {
    try {
        const foodItems = {
            BURGERS: [
                { name: 'Fried Chicken Burger', price: 'GBP 9.99', img: 'https://static.vecteezy.com/system/resources/previews/032/325/117/non_2x/fried-chicken-burger-isolated-on-transparent-background-file-cut-out-ai-generated-png.png' },
                { name: 'Double Cheeseburger', price: 'GBP 9.99', img: 'https://static.vecteezy.com/system/resources/previews/021/665/617/non_2x/beef-burger-isolated-png.png' },
                { name: 'Veggie Burger', price: 'GBP 8.99', img: 'https://static.vecteezy.com/system/resources/previews/036/627/287/non_2x/ai-generated-delicious-falafel-burger-on-transparent-background-png.png' },
                { name: 'Bacon Burger', price: 'GBP 10.99', img: 'https://static.vecteezy.com/system/resources/previews/036/334/241/non_2x/ai-generated-juicy-bacon-burger-on-transparent-background-png.png' },
                { name: 'Spicy Chicken Burger', price: 'GBP 10.49', img: 'https://static.vecteezy.com/system/resources/previews/027/143/850/non_2x/delicious-buffalo-chicken-burger-on-transparent-background-png.png' },
                { name: 'Classic Cheeseburger', price: 'GBP 8.99', img: 'https://static.vecteezy.com/system/resources/previews/027/144/278/original/tasty-classic-burger-isolated-on-transparent-background-png.png' }
            ],
            BREAKFAST: [
                { name: 'Pancakes', price: 'GBP 5.99', img: 'https://static.vecteezy.com/system/resources/previews/025/229/680/original/stack-of-tasty-pancakes-with-honey-on-transparent-background-png.png' },
                { name: 'Omelette', price: 'GBP 6.99', img: 'https://static.vecteezy.com/system/resources/previews/042/167/811/non_2x/ai-generated-3d-rendering-of-a-omelet-egg-in-a-plate-on-transparent-background-ai-generated-free-png.png' },
                { name: 'French Toast', price: 'GBP 5.49', img: 'https://static.vecteezy.com/system/resources/thumbnails/025/063/600/small/honey-toast-with-ai-generated-free-png.png' },
                { name: 'Breakfast Burrito', price: 'GBP 7.99', img: 'https://static.vecteezy.com/system/resources/previews/026/774/719/non_2x/burritos-with-ai-generated-free-png.png' },
                { name: 'Eggs Benedict', price: 'GBP 8.99', img: 'https://static.vecteezy.com/system/resources/previews/036/473/294/original/ai-generated-eggs-benedict-on-a-white-plate-transparent-background-png.png' },
                { name: 'Waffles', price: 'GBP 6.99', img: 'https://static.vecteezy.com/system/resources/previews/025/067/632/non_2x/waffle-with-ai-generated-free-png.png' }
            ],
            DRINKS: [
                { name: 'Coffee', price: 'GBP 2.99', img: 'https://static.vecteezy.com/system/resources/previews/021/049/268/non_2x/3d-realistic-coffee-cup-coffee-cup-cartoon-free-png.png' },
                { name: 'Latte', price: 'GBP 3.49', img: 'https://static.vecteezy.com/system/resources/thumbnails/029/250/363/small_2x/ai-generated-latte-coffee-icon-oil-paint-style-digital-paint-png.png' },
                { name: 'Smoothie', price: 'GBP 4.99', img: 'https://static.vecteezy.com/system/resources/previews/035/675/841/original/ai-generated-strawberry-smoothie-in-a-glass-free-png.png' },
                { name: 'Tea', price: 'GBP 2.49', img: 'https://static.vecteezy.com/system/resources/previews/029/285/046/non_2x/tea-cup-tea-cup-tea-cup-top-view-transparent-background-ai-generative-free-png.png' },
                { name: 'Orange Juice', price: 'GBP 3.99', img: 'https://static.vecteezy.com/system/resources/previews/027/536/068/non_2x/orange-juice-orange-juice-orange-juice-transparent-background-ai-generative-free-png.png' },
                { name: 'Milkshake', price: 'GBP 4.49', img: 'https://static.vecteezy.com/system/resources/previews/029/107/695/non_2x/chocolate-milkshake-with-toppings-on-a-transparent-background-ai-generative-free-png.png' }
            ],
            DESSERT: [
                { name: 'Chocolate Cake', price: 'GBP 4.99', img: 'https://static.vecteezy.com/system/resources/previews/009/887/171/non_2x/chocolate-cake-free-png.png' },
                { name: 'Ice Cream Sundae', price: 'GBP 5.49', img: 'https://static.vecteezy.com/system/resources/previews/025/065/153/original/ice-cream-sundae-with-ai-generated-free-png.png' },
                { name: 'Brownies', price: 'GBP 3.99', img: 'https://static.vecteezy.com/system/resources/previews/044/771/065/non_2x/a-stack-of-three-chocolate-brownies-on-a-white-background-ai-generate-png.png' },
                { name: 'Cheesecake', price: 'GBP 4.99', img: 'https://static.vecteezy.com/system/resources/previews/025/064/843/non_2x/cheesecake-with-ai-generated-free-png.png' },
                { name: 'Tiramisu', price: 'GBP 5.49', img: 'https://static.vecteezy.com/system/resources/previews/028/331/284/non_2x/classic-italian-tiramisu-cake-isolated-on-transparent-background-generative-ai-png.png' },
                { name: 'Macarons', price: 'GBP 3.99', img: 'https://static.vecteezy.com/system/resources/previews/026/757/722/original/macaron-with-ai-generated-free-png.png' }
            ]
        };

        // Loop through each category (BURGERS, BREAKFAST, etc.)
        for (const [category, items] of Object.entries(foodItems)) {
            const docRef = doc(db, 'foodItems', category); // Create a document reference for each category
            await setDoc(docRef, { items }); // Add the food items
        }

        console.log("Food items successfully added to Firestore!");
    } catch (error) {
        console.error("Error adding food items to Firestore: ", error);
    }
};

// Function to fetch food items from Firestore
export const fetchFoodItemsFromFirestore = async () => {
    try {
        const foodItemsCollection = collection(db, 'foodItems');
        const querySnapshot = await getDocs(foodItemsCollection);

        const foodData = {};
        querySnapshot.forEach((doc) => {
            foodData[doc.id] = doc.data().items; // Retrieve the food items from each document
        });

        return foodData;
    } catch (error) {
        console.error('Error fetching food items: ', error);
        return {};
    }
};

// Fetch guest names and age groups from Firestore
export const fetchGuestNames = async () => {
    try {
        const guestNamesCollection = collection(db, 'guestNames');
        const guestNamesSnapshot = await getDocs(guestNamesCollection);
        const guestDataList = guestNamesSnapshot.docs.map(doc => ({
            name: doc.data().name,
            ageGroup: doc.data().ageGroup,
        }));
        return guestDataList;
    } catch (error) {
        console.error('Error fetching guest names from Firestore:', error);
        throw error;
    }
};

// Function to save booking data to Firestore
export const saveBookingToFirestore = async (bookingData) => {
    try {
        const docRef = await addDoc(collection(db, 'hotelBookings'), bookingData);
        console.log("Booking saved with ID: ", docRef.id);
    } catch (error) {
        console.error("Error adding booking: ", error);
    }
};
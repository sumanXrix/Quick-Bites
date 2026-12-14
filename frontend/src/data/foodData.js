const foods = [
    // ==================== BURGERS ====================

    {
        id: 1,
        name: "Classic Chicken Burger",
        price: 149,
        category: "Burger",
        description: "Juicy chicken patty with lettuce, tomato and special sauce.",
        image: "🍔",
        rating: 4.5,
        isVeg: false
    },

    {
        id: 2,
        name: "Crispy Chicken Burger",
        price: 169,
        category: "Burger",
        description: "Crispy fried chicken fillet with fresh lettuce and mayo.",
        image: "🍔",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 3,
        name: "Double Chicken Burger",
        price: 229,
        category: "Burger",
        description: "Two delicious chicken patties with cheese and special sauce.",
        image: "🍔",
        rating: 4.8,
        isVeg: false
    },

    {
        id: 4,
        name: "Veg Cheese Burger",
        price: 129,
        category: "Burger",
        description: "Crispy vegetable patty topped with melted cheese and fresh vegetables.",
        image: "🍔",
        rating: 4.3,
        isVeg: true
    },

    {
        id: 5,
        name: "Paneer Burger",
        price: 159,
        category: "Burger",
        description: "Spicy paneer patty with lettuce, onion and creamy sauce.",
        image: "🍔",
        rating: 4.4,
        isVeg: true
    },

    {
        id: 6,
        name: "Spicy Chicken Burger",
        price: 179,
        category: "Burger",
        description: "Spicy crispy chicken with jalapeños and fiery sauce.",
        image: "🍔",
        rating: 4.7,
        isVeg: false
    },


    // ==================== PIZZA ====================

    {
        id: 7,
        name: "Margherita Pizza",
        price: 179,
        category: "Pizza",
        description: "Classic pizza topped with tomato sauce, mozzarella and herbs.",
        image: "🍕",
        rating: 4.4,
        isVeg: true
    },

    {
        id: 8,
        name: "Farmhouse Pizza",
        price: 249,
        category: "Pizza",
        description: "Loaded with onion, capsicum, tomato and fresh vegetables.",
        image: "🍕",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 9,
        name: "Paneer Tikka Pizza",
        price: 269,
        category: "Pizza",
        description: "Indian-style pizza topped with spicy paneer tikka and vegetables.",
        image: "🍕",
        rating: 4.7,
        isVeg: true
    },

    {
        id: 10,
        name: "Chicken Tikka Pizza",
        price: 299,
        category: "Pizza",
        description: "Loaded with juicy chicken tikka, onion and capsicum.",
        image: "🍕",
        rating: 4.8,
        isVeg: false
    },

    {
        id: 11,
        name: "Chicken Pepperoni Pizza",
        price: 329,
        category: "Pizza",
        description: "Cheesy pizza topped with chicken pepperoni and herbs.",
        image: "🍕",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 12,
        name: "Cheese Burst Pizza",
        price: 279,
        category: "Pizza",
        description: "Extra cheesy pizza with a delicious cheese-filled crust.",
        image: "🍕",
        rating: 4.7,
        isVeg: true
    },


    // ==================== BIRYANI ====================

    {
        id: 13,
        name: "Chicken Biryani",
        price: 249,
        category: "Biryani",
        description: "Aromatic basmati rice cooked with tender chicken and spices.",
        image: "🍛",
        rating: 4.8,
        isVeg: false
    },

    {
        id: 14,
        name: "Chicken Dum Biryani",
        price: 279,
        category: "Biryani",
        description: "Slow-cooked chicken biryani prepared with traditional spices.",
        image: "🍛",
        rating: 4.9,
        isVeg: false
    },

    {
        id: 15,
        name: "Mutton Biryani",
        price: 329,
        category: "Biryani",
        description: "Tender mutton pieces cooked with fragrant basmati rice.",
        image: "🍛",
        rating: 4.8,
        isVeg: false
    },

    {
        id: 16,
        name: "Egg Biryani",
        price: 199,
        category: "Biryani",
        description: "Flavourful basmati rice served with perfectly cooked eggs.",
        image: "🍛",
        rating: 4.3,
        isVeg: false
    },

    {
        id: 17,
        name: "Veg Biryani",
        price: 179,
        category: "Biryani",
        description: "Aromatic rice cooked with fresh vegetables and aromatic spices.",
        image: "🍛",
        rating: 4.2,
        isVeg: true
    },

    {
        id: 18,
        name: "Paneer Biryani",
        price: 219,
        category: "Biryani",
        description: "Basmati rice cooked with spicy paneer and aromatic spices.",
        image: "🍛",
        rating: 4.5,
        isVeg: true
    },


    // ==================== STARTERS ====================

    {
        id: 19,
        name: "Chicken Wings",
        price: 219,
        category: "Starters",
        description: "Crispy chicken wings tossed in a delicious spicy sauce.",
        image: "🍗",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 20,
        name: "Chicken Nuggets",
        price: 169,
        category: "Starters",
        description: "Golden crispy chicken nuggets served with dipping sauce.",
        image: "🍗",
        rating: 4.5,
        isVeg: false
    },

    {
        id: 21,
        name: "Chicken Popcorn",
        price: 179,
        category: "Starters",
        description: "Bite-sized crispy chicken pieces perfect for snacking.",
        image: "🍗",
        rating: 4.7,
        isVeg: false
    },

    {
        id: 22,
        name: "Paneer Tikka",
        price: 199,
        category: "Starters",
        description: "Grilled paneer cubes marinated in Indian spices.",
        image: "🧀",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 23,
        name: "Veg Spring Rolls",
        price: 149,
        category: "Starters",
        description: "Crispy rolls filled with fresh vegetables.",
        image: "🥢",
        rating: 4.2,
        isVeg: true
    },


    // ==================== SNACKS ====================

    {
        id: 24,
        name: "French Fries",
        price: 99,
        category: "Snacks",
        description: "Crispy golden french fries seasoned with salt.",
        image: "🍟",
        rating: 4.4,
        isVeg: true
    },

    {
        id: 25,
        name: "Peri Peri Fries",
        price: 129,
        category: "Snacks",
        description: "Crispy fries coated with spicy peri peri seasoning.",
        image: "🍟",
        rating: 4.6,
        isVeg: true
    },

    {
        id: 26,
        name: "Cheese Fries",
        price: 159,
        category: "Snacks",
        description: "Golden fries covered with creamy melted cheese.",
        image: "🍟",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 27,
        name: "Loaded Nachos",
        price: 179,
        category: "Snacks",
        description: "Crunchy nachos loaded with cheese, vegetables and sauce.",
        image: "🌮",
        rating: 4.3,
        isVeg: true
    },

    {
        id: 28,
        name: "Garlic Bread",
        price: 129,
        category: "Snacks",
        description: "Freshly baked bread topped with garlic butter and herbs.",
        image: "🥖",
        rating: 4.4,
        isVeg: true
    },

    {
        id: 29,
        name: "Cheese Garlic Bread",
        price: 169,
        category: "Snacks",
        description: "Garlic bread topped with a generous layer of melted cheese.",
        image: "🥖",
        rating: 4.6,
        isVeg: true
    },


    // ==================== MOMOS ====================

    {
        id: 30,
        name: "Veg Steamed Momos",
        price: 119,
        category: "Momos",
        description: "Soft steamed dumplings filled with seasoned vegetables.",
        image: "🥟",
        rating: 4.3,
        isVeg: true
    },

    {
        id: 31,
        name: "Chicken Steamed Momos",
        price: 149,
        category: "Momos",
        description: "Steamed dumplings filled with juicy seasoned chicken.",
        image: "🥟",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 32,
        name: "Chicken Fried Momos",
        price: 169,
        category: "Momos",
        description: "Crispy fried momos filled with spicy chicken.",
        image: "🥟",
        rating: 4.7,
        isVeg: false
    },

    {
        id: 33,
        name: "Paneer Momos",
        price: 149,
        category: "Momos",
        description: "Steamed momos filled with delicious spicy paneer.",
        image: "🥟",
        rating: 4.4,
        isVeg: true
    },


    // ==================== NOODLES ====================

    {
        id: 34,
        name: "Veg Hakka Noodles",
        price: 149,
        category: "Noodles",
        description: "Stir-fried noodles tossed with fresh vegetables and sauces.",
        image: "🍜",
        rating: 4.3,
        isVeg: true
    },

    {
        id: 35,
        name: "Chicken Hakka Noodles",
        price: 189,
        category: "Noodles",
        description: "Stir-fried noodles with tender chicken and vegetables.",
        image: "🍜",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 36,
        name: "Schezwan Noodles",
        price: 169,
        category: "Noodles",
        description: "Spicy noodles cooked with Schezwan sauce and vegetables.",
        image: "🍜",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 37,
        name: "Chicken Schezwan Noodles",
        price: 209,
        category: "Noodles",
        description: "Spicy Schezwan noodles loaded with chicken and vegetables.",
        image: "🍜",
        rating: 4.7,
        isVeg: false
    },


    // ==================== ROLLS ====================

    {
        id: 38,
        name: "Chicken Kathi Roll",
        price: 159,
        category: "Rolls",
        description: "Paratha roll filled with spicy chicken, onion and sauce.",
        image: "🌯",
        rating: 4.6,
        isVeg: false
    },

    {
        id: 39,
        name: "Egg Roll",
        price: 99,
        category: "Rolls",
        description: "Classic Indian roll made with egg, onion and spicy sauce.",
        image: "🌯",
        rating: 4.4,
        isVeg: false
    },

    {
        id: 40,
        name: "Paneer Kathi Roll",
        price: 139,
        category: "Rolls",
        description: "Soft paratha filled with spicy paneer and fresh vegetables.",
        image: "🌯",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 41,
        name: "Double Egg Chicken Roll",
        price: 189,
        category: "Rolls",
        description: "Loaded roll with chicken, double egg, onion and sauces.",
        image: "🌯",
        rating: 4.7,
        isVeg: false
    },


    // ==================== SANDWICH ====================

    {
        id: 42,
        name: "Veg Grilled Sandwich",
        price: 119,
        category: "Sandwich",
        description: "Grilled sandwich stuffed with fresh vegetables and cheese.",
        image: "🥪",
        rating: 4.2,
        isVeg: true
    },

    {
        id: 43,
        name: "Chicken Grilled Sandwich",
        price: 159,
        category: "Sandwich",
        description: "Grilled sandwich filled with seasoned chicken and cheese.",
        image: "🥪",
        rating: 4.5,
        isVeg: false
    },

    {
        id: 44,
        name: "Cheese Corn Sandwich",
        price: 139,
        category: "Sandwich",
        description: "Creamy cheese and sweet corn grilled between toasted bread.",
        image: "🥪",
        rating: 4.3,
        isVeg: true
    },


    // ==================== DRINKS ====================

    {
        id: 45,
        name: "Cold Coffee",
        price: 129,
        category: "Drinks",
        description: "Refreshing chilled coffee topped with creamy foam.",
        image: "🥤",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 46,
        name: "Chocolate Shake",
        price: 149,
        category: "Drinks",
        description: "Rich and creamy chocolate milkshake.",
        image: "🥤",
        rating: 4.6,
        isVeg: true
    },

    {
        id: 47,
        name: "Strawberry Shake",
        price: 149,
        category: "Drinks",
        description: "Sweet and refreshing strawberry milkshake.",
        image: "🥤",
        rating: 4.4,
        isVeg: true
    },

    {
        id: 48,
        name: "Mango Shake",
        price: 139,
        category: "Drinks",
        description: "Creamy mango shake made with fresh mango flavour.",
        image: "🥭",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 49,
        name: "Fresh Lime Soda",
        price: 89,
        category: "Drinks",
        description: "Refreshing lime drink with a fizzy twist.",
        image: "🍋",
        rating: 4.2,
        isVeg: true
    },

    {
        id: 50,
        name: "Masala Lemonade",
        price: 99,
        category: "Drinks",
        description: "Refreshing lemonade with a spicy Indian masala twist.",
        image: "🍋",
        rating: 4.3,
        isVeg: true
    },


    // ==================== DESSERTS ====================

    {
        id: 51,
        name: "Chocolate Brownie",
        price: 119,
        category: "Dessert",
        description: "Soft and rich chocolate brownie served fresh.",
        image: "🍫",
        rating: 4.6,
        isVeg: true
    },

    {
        id: 52,
        name: "Chocolate Lava Cake",
        price: 159,
        category: "Dessert",
        description: "Warm chocolate cake with a gooey chocolate centre.",
        image: "🍰",
        rating: 4.8,
        isVeg: true
    },

    {
        id: 53,
        name: "Vanilla Ice Cream",
        price: 89,
        category: "Dessert",
        description: "Classic creamy vanilla ice cream.",
        image: "🍨",
        rating: 4.2,
        isVeg: true
    },

    {
        id: 54,
        name: "Chocolate Ice Cream",
        price: 99,
        category: "Dessert",
        description: "Creamy chocolate ice cream for chocolate lovers.",
        image: "🍨",
        rating: 4.5,
        isVeg: true
    },

    {
        id: 55,
        name: "Gulab Jamun",
        price: 99,
        category: "Dessert",
        description: "Soft milk-solid dumplings soaked in sweet sugar syrup.",
        image: "🍮",
        rating: 4.6,
        isVeg: true
    }

];


export default foods;
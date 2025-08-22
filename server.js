const express = require('express');
const app = express();


app.set('view engine', 'ejs'); // configuring EJS as the templating engine

const RESTAURANT = {
  name: 'The Green Byte Bistro',
  isOpen: true,
  address: '742 Evergreen Rd, Mapleview, OS 45502',
  phone: '555-321-9876',
  menu: [
    { 
      id: 1,
      name: 'Quantum Quinoa Mushroom Burger',
      price: 13.00,
      rating: 4,
      category: 'mains',
      details: 'A vegetarian burger made with a quinoa and mushroom patty, it will take you to another realm.'
    },
    { 
      id: 2,
      name: 'Binary Berry Cheesecake',
      price: 10.11,
      rating: 3,
      category: 'desserts',
      details: 'A creamy cheesecake bursting with flavor. A mix of berries in every byte.'
    },
    { 
      id: 3,
      name: 'Recursive Rigatoni',
      price: 17.00,
      rating: 5,
      category: 'mains',
      details: 'A classic rigatoni pasta dish, layered with rich tomato sauce and herbs. You\'ll keep coming back for more.'
    },
    { 
      id: 4,
      name: 'Pumpkin Pi Squared',
      price: 3.14,
      rating: 5,
      category: 'desserts',
      details: 'A delightful pumpkin dessert, squared and spiced to perfection.'
    },
    { 
      id: 5,
      name: 'Fibonacci String Bean Fries',
      price: 11.23,
      rating: 5,
      category: 'sides',
      details: 'Crispy and lightly seasoned string bean fries, served in a pattern for a fun twist.'
    }
  ]
}


// HOME route:
app.get('/', (req, res) => {
  res.render('home', { // renders home.ejs template
    restaurant: RESTAURANT // passing 'RESTAURANT' data (above) to be used in home.ejs
  }); // now can access EJS variables in the HTML of 'home'
});



// MENU route:
app.get('/menu', (req, res) => { // new 'menu' route
  res.render('menu', { // renders the menu.ejs template
    menu: RESTAURANT.menu // passing 'menu' array data (from RESTAURANTS above) to be used in menu.ejs
  });
});



// CATEGORY route:
app.get('/menu/:category', (req, res) => {
  const category = req.params.category; // using 'category' as a route parameter
  const filteredMenu = RESTAURANT.menu.filter(item => item.category === category); // filtering menu items by category
  res.render('category', { categoryName: category, menu: filteredMenu 
  }); // passing category name and filtered menu to category.ejs
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

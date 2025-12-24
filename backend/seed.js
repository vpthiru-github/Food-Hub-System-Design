require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const Food = require('./models/Food');
const Location = require('./models/Location');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await Food.deleteMany({});
    await Location.deleteMany({});
    
    console.log('Cleared existing data...');

    // Create sample users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const customer = await User.create({
      name: 'John Doe',
      email: 'john@test.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'customer',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001'
    });

    const restaurantOwner = await User.create({
      name: 'Restaurant Owner',
      email: 'owner@test.com',
      password: hashedPassword,
      phone: '9876543211',
      role: 'restaurant',
      city: 'New York'
    });

    console.log('Created users...');

    // Create restaurants
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Pizza Paradise',
        owner: restaurantOwner._id,
        cuisineType: ['Italian', 'Pizza'],
        address: '456 Pizza Street',
        city: 'New York',
        phone: '9876543220',
        email: 'contact@pizzaparadise.com',
        coordinates: {
          latitude: 40.7128,
          longitude: -74.0060
        },
        rating: 4.5,
        deliveryTime: 30,
        deliveryRadius: 5,
        deliveryCharge: 50,
        minOrderValue: 200,
        isOpen: true,
        openingHours: {
          monday: { open: '10:00', close: '22:00' },
          tuesday: { open: '10:00', close: '22:00' },
          wednesday: { open: '10:00', close: '22:00' },
          thursday: { open: '10:00', close: '22:00' },
          friday: { open: '10:00', close: '23:00' },
          saturday: { open: '10:00', close: '23:00' },
          sunday: { open: '11:00', close: '22:00' }
        }
      },
      {
        name: 'Burger Hub',
        owner: restaurantOwner._id,
        cuisineType: ['American', 'Burgers', 'Fast Food'],
        address: '789 Burger Lane',
        city: 'New York',
        phone: '9876543221',
        email: 'contact@burgerhub.com',
        coordinates: {
          latitude: 40.7589,
          longitude: -73.9851
        },
        rating: 4.3,
        deliveryTime: 25,
        deliveryRadius: 4,
        deliveryCharge: 40,
        minOrderValue: 150,
        isOpen: true,
        openingHours: {
          monday: { open: '09:00', close: '23:00' },
          tuesday: { open: '09:00', close: '23:00' },
          wednesday: { open: '09:00', close: '23:00' },
          thursday: { open: '09:00', close: '23:00' },
          friday: { open: '09:00', close: '00:00' },
          saturday: { open: '09:00', close: '00:00' },
          sunday: { open: '10:00', close: '23:00' }
        }
      },
      {
        name: 'Sushi Station',
        owner: restaurantOwner._id,
        cuisineType: ['Japanese', 'Sushi', 'Asian'],
        address: '321 Sushi Avenue',
        city: 'New York',
        phone: '9876543222',
        email: 'contact@sushistation.com',
        coordinates: {
          latitude: 40.7614,
          longitude: -73.9776
        },
        rating: 4.7,
        deliveryTime: 40,
        deliveryRadius: 6,
        deliveryCharge: 60,
        minOrderValue: 300,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '12:00', close: '22:00' }
        }
      },
      {
        name: 'Taco Fiesta',
        owner: restaurantOwner._id,
        cuisineType: ['Mexican', 'Tacos', 'Latin'],
        address: '654 Taco Boulevard',
        city: 'Los Angeles',
        phone: '9876543223',
        email: 'contact@tacofiesta.com',
        coordinates: {
          latitude: 34.0522,
          longitude: -118.2437
        },
        rating: 4.4,
        deliveryTime: 30,
        deliveryRadius: 5,
        deliveryCharge: 45,
        minOrderValue: 180,
        isOpen: true,
        openingHours: {
          monday: { open: '10:00', close: '22:00' },
          tuesday: { open: '10:00', close: '22:00' },
          wednesday: { open: '10:00', close: '22:00' },
          thursday: { open: '10:00', close: '22:00' },
          friday: { open: '10:00', close: '23:00' },
          saturday: { open: '10:00', close: '23:00' },
          sunday: { open: '11:00', close: '22:00' }
        }
      },
      {
        name: 'Curry House',
        owner: restaurantOwner._id,
        cuisineType: ['Indian', 'Curry', 'Asian'],
        address: '987 Spice Road',
        city: 'New York',
        phone: '9876543224',
        email: 'contact@curryhouse.com',
        coordinates: {
          latitude: 40.7489,
          longitude: -73.9680
        },
        rating: 4.6,
        deliveryTime: 35,
        deliveryRadius: 5,
        deliveryCharge: 50,
        minOrderValue: 250,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '23:00' },
          tuesday: { open: '11:00', close: '23:00' },
          wednesday: { open: '11:00', close: '23:00' },
          thursday: { open: '11:00', close: '23:00' },
          friday: { open: '11:00', close: '00:00' },
          saturday: { open: '11:00', close: '00:00' },
          sunday: { open: '12:00', close: '23:00' }
        }
      },
      {
        name: 'Pasta Palace',
        owner: restaurantOwner._id,
        cuisineType: ['Italian', 'Pasta', 'European'],
        address: '147 Pasta Lane',
        city: 'Chicago',
        phone: '9876543225',
        email: 'contact@pastapalace.com',
        coordinates: {
          latitude: 41.8781,
          longitude: -87.6298
        },
        rating: 4.5,
        deliveryTime: 35,
        deliveryRadius: 5,
        deliveryCharge: 55,
        minOrderValue: 220,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '12:00', close: '22:00' }
        }
      },
      {
        name: 'Dragon Wok',
        owner: restaurantOwner._id,
        cuisineType: ['Chinese', 'Asian', 'Noodles'],
        address: '258 Dragon Street',
        city: 'San Francisco',
        phone: '9876543226',
        email: 'contact@dragonwok.com',
        coordinates: {
          latitude: 37.7749,
          longitude: -122.4194
        },
        rating: 4.4,
        deliveryTime: 30,
        deliveryRadius: 4,
        deliveryCharge: 50,
        minOrderValue: 200,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '12:00', close: '22:00' }
        }
      },
      {
        name: 'BBQ Barn',
        owner: restaurantOwner._id,
        cuisineType: ['American', 'BBQ', 'Grill'],
        address: '369 Smoke Road',
        city: 'Austin',
        phone: '9876543227',
        email: 'contact@bbqbarn.com',
        coordinates: {
          latitude: 30.2672,
          longitude: -97.7431
        },
        rating: 4.8,
        deliveryTime: 40,
        deliveryRadius: 6,
        deliveryCharge: 60,
        minOrderValue: 280,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '12:00', close: '22:00' }
        }
      }
    ]);

    console.log('Created 8 restaurants...');

    // Create foods for each restaurant
    const foods = [];

    // Pizza Paradise foods
    foods.push(
      {
        restaurant: restaurants[0]._id,
        name: 'Margherita Pizza',
        description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
        category: 'Pizza',
        price: 299,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002',
        rating: 4.6,
        isAvailable: true,
        preparationTime: 20,
        isVegetarian: true,
        calories: 800
      },
      {
        restaurant: restaurants[0]._id,
        name: 'Pepperoni Pizza',
        description: 'Loaded with pepperoni and melted cheese',
        category: 'Pizza',
        price: 349,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e',
        rating: 4.7,
        isAvailable: true,
        preparationTime: 20,
        calories: 950
      },
      {
        restaurant: restaurants[0]._id,
        name: 'Garlic Breadsticks',
        description: 'Crispy breadsticks with garlic butter',
        category: 'Appetizer',
        price: 99,
        image: 'https://images.unsplash.com/photo-1619895092538-128341789043',
        rating: 4.4,
        isAvailable: true,
        preparationTime: 10,
        isVegetarian: true,
        calories: 350
      }
    );

    // Burger Hub foods
    foods.push(
      {
        restaurant: restaurants[1]._id,
        name: 'Classic Cheeseburger',
        description: 'Beef patty with cheese, lettuce, tomato, and special sauce',
        category: 'Burgers',
        price: 199,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        rating: 4.5,
        isAvailable: true,
        preparationTime: 15,
        calories: 650
      },
      {
        restaurant: restaurants[1]._id,
        name: 'Chicken Burger',
        description: 'Crispy chicken with mayo and lettuce',
        category: 'Burgers',
        price: 179,
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086',
        rating: 4.4,
        isAvailable: true,
        preparationTime: 15,
        calories: 580
      },
      {
        restaurant: restaurants[1]._id,
        name: 'French Fries',
        description: 'Crispy golden fries with salt',
        category: 'Sides',
        price: 79,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877',
        rating: 4.3,
        isAvailable: true,
        preparationTime: 8,
        isVegetarian: true,
        calories: 400
      }
    );

    // Sushi Station foods
    foods.push(
      {
        restaurant: restaurants[2]._id,
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber wrapped in rice',
        category: 'Sushi',
        price: 249,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351',
        rating: 4.8,
        isAvailable: true,
        preparationTime: 25,
        calories: 450
      },
      {
        restaurant: restaurants[2]._id,
        name: 'Salmon Nigiri',
        description: 'Fresh salmon on seasoned rice',
        category: 'Sushi',
        price: 299,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56',
        rating: 4.9,
        isAvailable: true,
        preparationTime: 20,
        calories: 350
      },
      {
        restaurant: restaurants[2]._id,
        name: 'Miso Soup',
        description: 'Traditional Japanese soup with tofu',
        category: 'Soup',
        price: 99,
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84',
        rating: 4.5,
        isAvailable: true,
        preparationTime: 10,
        isVegetarian: true,
        calories: 120
      }
    );

    // Taco Fiesta foods
    foods.push(
      {
        restaurant: restaurants[3]._id,
        name: 'Beef Tacos',
        description: 'Seasoned beef with salsa, cheese, and lettuce',
        category: 'Tacos',
        price: 159,
        image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828',
        rating: 4.6,
        isAvailable: true,
        preparationTime: 15,
        isSpicy: true,
        calories: 520
      },
      {
        restaurant: restaurants[3]._id,
        name: 'Chicken Quesadilla',
        description: 'Grilled chicken with melted cheese in tortilla',
        category: 'Main',
        price: 189,
        image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9',
        rating: 4.5,
        isAvailable: true,
        preparationTime: 18,
        calories: 680
      },
      {
        restaurant: restaurants[3]._id,
        name: 'Nachos Supreme',
        description: 'Tortilla chips with cheese, jalapenos, and salsa',
        category: 'Appetizer',
        price: 149,
        image: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063',
        rating: 4.4,
        isAvailable: true,
        preparationTime: 12,
        isVegetarian: true,
        isSpicy: true,
        calories: 550
      }
    );

    // Curry House foods
    foods.push(
      {
        restaurant: restaurants[4]._id,
        name: 'Butter Chicken',
        description: 'Tender chicken in creamy tomato sauce',
        category: 'Curry',
        price: 279,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398',
        rating: 4.8,
        isAvailable: true,
        preparationTime: 25,
        isSpicy: true,
        calories: 720
      },
      {
        restaurant: restaurants[4]._id,
        name: 'Vegetable Biryani',
        description: 'Aromatic rice with mixed vegetables and spices',
        category: 'Rice',
        price: 229,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8',
        rating: 4.6,
        isAvailable: true,
        preparationTime: 30,
        isVegetarian: true,
        isSpicy: true,
        calories: 580
      },
      {
        restaurant: restaurants[4]._id,
        name: 'Garlic Naan',
        description: 'Fresh baked bread with garlic and butter',
        category: 'Bread',
        price: 49,
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950',
        rating: 4.7,
        isAvailable: true,
        preparationTime: 10,
        isVegetarian: true,
        calories: 280
      }
    );

    // Pasta Palace foods
    foods.push(
      {
        restaurant: restaurants[5]._id,
        name: 'Spaghetti Carbonara',
        description: 'Creamy pasta with bacon and parmesan',
        category: 'Pasta',
        price: 259,
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3',
        rating: 4.7,
        isAvailable: true,
        preparationTime: 20,
        calories: 720
      },
      {
        restaurant: restaurants[5]._id,
        name: 'Penne Arrabiata',
        description: 'Pasta in spicy tomato sauce',
        category: 'Pasta',
        price: 229,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9',
        rating: 4.5,
        isAvailable: true,
        preparationTime: 18,
        isVegetarian: true,
        isSpicy: true,
        calories: 580
      },
      {
        restaurant: restaurants[5]._id,
        name: 'Tiramisu',
        description: 'Classic Italian coffee-flavored dessert',
        category: 'Dessert',
        price: 129,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9',
        rating: 4.9,
        isAvailable: true,
        preparationTime: 5,
        isVegetarian: true,
        calories: 450
      }
    );

    // Dragon Wok foods
    foods.push(
      {
        restaurant: restaurants[6]._id,
        name: 'Chicken Fried Rice',
        description: 'Wok-tossed rice with chicken and vegetables',
        category: 'Rice',
        price: 199,
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b',
        rating: 4.6,
        isAvailable: true,
        preparationTime: 15,
        calories: 620
      },
      {
        restaurant: restaurants[6]._id,
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables',
        category: 'Noodles',
        price: 179,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246',
        rating: 4.5,
        isAvailable: true,
        preparationTime: 15,
        isVegetarian: true,
        calories: 550
      },
      {
        restaurant: restaurants[6]._id,
        name: 'Spring Rolls',
        description: 'Crispy vegetable spring rolls',
        category: 'Appetizer',
        price: 99,
        image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960',
        rating: 4.4,
        isAvailable: true,
        preparationTime: 10,
        isVegetarian: true,
        calories: 320
      }
    );

    // BBQ Barn foods
    foods.push(
      {
        restaurant: restaurants[7]._id,
        name: 'BBQ Ribs',
        description: 'Slow-cooked ribs with smoky BBQ sauce',
        category: 'BBQ',
        price: 449,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
        rating: 4.9,
        isAvailable: true,
        preparationTime: 35,
        calories: 980
      },
      {
        restaurant: restaurants[7]._id,
        name: 'Pulled Pork Sandwich',
        description: 'Tender pulled pork with coleslaw',
        category: 'Sandwich',
        price: 279,
        image: 'https://images.unsplash.com/photo-1619894991209-e7483796f26d',
        rating: 4.7,
        isAvailable: true,
        preparationTime: 20,
        calories: 750
      },
      {
        restaurant: restaurants[7]._id,
        name: 'Mac & Cheese',
        description: 'Creamy macaroni and cheese',
        category: 'Sides',
        price: 129,
        image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686',
        rating: 4.6,
        isAvailable: true,
        preparationTime: 12,
        isVegetarian: true,
        calories: 520
      }
    );

    await Food.insertMany(foods);
    console.log(`Created ${foods.length} food items...`);

    // Create sample locations for customer
    await Location.insertMany([
      {
        userId: customer._id,
        label: 'Home',
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        coordinates: {
          latitude: 40.7505,
          longitude: -73.9934
        },
        isDefault: true
      },
      {
        userId: customer._id,
        label: 'Office',
        street: '456 Business Avenue',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        coordinates: {
          latitude: 40.7589,
          longitude: -73.9851
        },
        isDefault: false
      }
    ]);

    console.log('Created sample locations...');
    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Sample login credentials:');
    console.log('Customer: john@test.com / password123');
    console.log('Owner: owner@test.com / password123');
    console.log(`\n🍕 Created ${restaurants.length} restaurants`);
    console.log(`🍔 Created ${foods.length} food items`);
    console.log('📍 Created 2 delivery locations');
    
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

connectDB().then(() => seedData());

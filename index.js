const express = require('express');
const app = express();
const port = 3000;

//Middleware to parse incoming JSON requests
app.use(express.json());    

// in-memory storage 

let cars = [
    {
        id: 1,
        make: 'Toyota',
        model: 'Camry', 
        year: 2020,
        price: 240000,
        color: 'Red',
        description: 'A reliable and fuel-efficient sedan with a comfortable interior and advanced safety features.',
    },
    {
        id: 2,
        make: 'Honda',
        model: 'Civic',
        year: 2021,
        price: 200000,
        color: 'Blue',
        description: 'A compact and affordable sedan with a spacious interior and good fuel economy.',  
    },
    {
        id: 3,
        make: 'Ford',
        model: 'Mustang',   
        year: 2024,
        price: 350000,
        color: 'Black',
        description: 'A classic American muscle car with a powerful engine and sleek design.',
    },
]; 
// Variable to keep track of the next available ID
let nextId = 4; 

//1. CREATE a new car
app.post('/cars', (req, res) => {
    const { make, model, year, price, color, description } = req.body;  
    
    if (!make || !model || !year || !price || !color || !description) {
        return res.status(400).json({ error: 'All fields are required.' });
    }   

    const newCar = {
        id: nextId++,
        make,
        model,
        year: Number(year),
        price: Number(price),
        color,
        description
    };
    cars.push(newCar);
    res.status(201).json(newCar);
});

//2. GET all cars
app.get('/cars', (req, res) => {
    res.json(cars);
});

//3. GET a specific car by ID
app.get('/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const car = cars.find(c => c.id === carId);
   
    if (!car) {
        return res.status(404).json({ error: 'Car not found.' });
    }
    res.json(car);
});

// 4. UPDATE a specific car by ID
app.put('/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const carIndex = cars.findIndex(c => c.id === carId);
    if (carIndex === -1) {
        return res.status(404).json({ error: 'Car not found.' });
    } 
    const { make, model, year, price, color, description } = req.body; 
    const existingCar = cars[carIndex];
    
    // update only the fields that are provided in the request body
    const updatedCar = {
        ...existingCar,
        make: make || existingCar.make,
        model: model || existingCar.model,
        year: year ? Number(year) : existingCar.year,
        price: price ? Number(price) : existingCar.price,
        color: color || existingCar.color,
        description: description || existingCar.description
    };

    cars[carIndex] = updatedCar;
    res.json(updatedCar);
});

// 5. DELETE a specific car by ID
app.delete('/cars/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const carIndex = cars.findIndex(c => c.id === carId);
    
    if (carIndex === -1) {
        return res.status(404).json({ error: 'Car not found.' });
    }
    const deletedCar = cars.splice(carIndex, 1);
    res.json(deletedCar[0]);
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
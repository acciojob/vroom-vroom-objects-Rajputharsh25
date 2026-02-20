// Car constructor function
function Car(make, model) {
    this.make = make;
    this.model = model;
}

// Method added to Car prototype
Car.prototype.getMakeModel = function() {
    return this.make + " " + this.model;
};


// SportsCar constructor function
function SportsCar(make, model, topSpeed) {
    // Call Car constructor to inherit properties
    Car.call(this, make, model);
    this.topSpeed = topSpeed;
}

// Inherit from Car prototype
SportsCar.prototype = Object.create(Car.prototype);

// Fix constructor reference
SportsCar.prototype.constructor = SportsCar;

// Method added to SportsCar prototype
SportsCar.prototype.getTopSpeed = function() {
    return this.topSpeed;
};


// Make available globally for Cypress tests
window.Car = Car;
window.SportsCar = SportsCar;


// Example usage
const car = new SportsCar("Ferrari", "Testarossa", 200);

console.log(car.getMakeModel()); // Ferrari Testarossa
console.log(car.getTopSpeed());  // 200
console.log(car.make);           // Ferrari
console.log(car.model);          // Testarossa
console.log(car.topSpeed);       // 200

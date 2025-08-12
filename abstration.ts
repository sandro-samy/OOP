interface Shape {
  area(): number;
  perimeter(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}
  
  area() {
    return Math.PI * this.radius * this.radius;
  }

  perimeter() {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}
  
  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

function calculateTotalArea(shape: Shape): number { 
  return Number(shape.area().toFixed(1));
}

const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);

console.log(`Circle Area: ${calculateTotalArea(circle)}`);
console.log(`Rectangle Area: ${calculateTotalArea(rectangle)}`);
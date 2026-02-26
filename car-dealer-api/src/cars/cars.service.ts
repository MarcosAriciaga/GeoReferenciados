import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, Create } from 'src/models/car.model';

@Injectable()
export class CarsService {
    private cars : Car[] = [
        {
            id: 1,
            name: "Toyota",
            model: 2025
        },
        {
            id: 2,
            name: "Tesla",
            model: 2025
        },
        {
            id: 3,
            name: "Mazda",
            model: 2025
        },

    ];

    findAllCars(){
        return this.cars;
    }

    getCarById(id: number) : Car{
        const car = this.cars.find(car => car.id === id);
        if(!car) throw new NotFoundException(`Car with id: ${id} doesnt exist`);
        return car;
    }

    createCar(car : Create) : Car{
        const ids = this.cars.map(c=>c.id);
        const nextId = Math.max(...ids) + 1 //1,2,3,4,5,6
        const newCar : Car = {
            id : nextId,
            ...car
            //name: car.name,
            //model : car.model
        };
        this.cars.push(newCar);
        return newCar;
    }

    // ... (resto del código igual)

updateCar(id: number, carData: Create): Car {
    let car = this.getCarById(id); 
    this.cars = this.cars.map( c => {
        if (c.id === id) {
            car = { ...car, ...carData, id };
            return car;
        }
        return c;
    });

    return car;
}

deleteCar(id: number): void {
    const car = this.getCarById(id); 
    this.cars = this.cars.filter(car => car.id !== id);
}

}

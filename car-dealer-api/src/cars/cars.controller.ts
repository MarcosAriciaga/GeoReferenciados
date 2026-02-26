import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import { create } from 'domain';
import type { Car, Create } from 'src/models/car.model';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService:CarsService){}
    @Get()
    getAllCars(){
        return this.carsService.findAllCars();
    }

    @Get(':id')
    getCarsById( @Param('id', ParseIntPipe) id : number){
        const car = this.carsService.getCarById(id);
        return car;
    }

    @Post()
        createCar(@Body() body : Create){
            const result = this.carsService.createCar(body);
            return result;
        }

        @Put(':id')
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: Create
    ) {
        return this.carsService.updateCar(id, body);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT) 
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        return this.carsService.deleteCar(id);
    }
    

    @Get(':id/:model')
    getModelByCarId(
        @Param('id', ParseIntPipe) id : number,
        @Param('model', UppercasePipe) model : string
    ){
        return model;
    }
}

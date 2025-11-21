import Cars from '../schema/cars.schema.js';
import asyncHandler from '../utils/async-handler.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/success-response.js';

class CarsController {
    create = asyncHandler(async (req, res) => {
        const { name } = req.body;
        const existsCar = await Cars.findOne({ name });
        if (existsCar){
            throw new ApiError(409, 'The car already exists');
        }
        const newCar = await Cars.create(req.body);
        return successRes(res, newCar, 201);
    });


    findAll = asyncHandler(async(_req, res) => {
        const cars = await Cars.find();
        return successRes(res, cars, 200);
    })

    findOne = asyncHandler(async(req, res) => {
        const car = await Cars.findById(req.params.id);
        if (!car) {
            throw new ApiError(404, 'not found');
        }
        return successRes(res, car, 200);
    })

    update = asyncHandler(async(req, res) => {
        const car = await Cars.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!car) {
            throw new ApiError(404, 'not found');
        }
        return successRes(res, car, 200);
    })

    remove = asyncHandler(async(req, res) => {
        const car = await Cars.findByIdAndDelete(req.params.id);
        if (!car) {
            throw new ApiError(404, 'not found');
        }
        return successRes(res, car, 200);
    })
}

export default new CarsController();

import Cars from '../schema/cars.schema.js';

class CarsController {
    async create(req, res) {
        try {
            const newCar = await Cars.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'success',
                data: newCar
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async findAll(_req, res) {
        try {
            const cars = await Cars.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: cars
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async findOne(req, res) {
        try {
            const car = await Cars.findById(req.params.id);
            if (!car) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: car
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async update(req, res) {
        try {
            const car = await Cars.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!car) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: car
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async remove(req, res) {
        try {
            const car = await Cars.findByIdAndDelete(req.params.id);
            if (!car) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: {}
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
}

export default new CarsController();

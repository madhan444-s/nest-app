import { Injectable } from '@nestjs/common';
import { Employee } from '../schemas/employees.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { createEmployeeDto } from 'src/dto/createEmployee.dto';

@Injectable()
export class EmployeesService {

    constructor(@InjectModel(Employee.name) private EmployeeModel: Model<Employee>) { }

    async findAll(): Promise<Employee[]> {
        return this.EmployeeModel.find().exec()
    }

    async create(body: createEmployeeDto) {
        const employee = new this.EmployeeModel(body)
        return employee.save()
    }
}

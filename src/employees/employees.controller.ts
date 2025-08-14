import { Body, Controller, Get, Post, } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { createEmployeeDto } from 'src/dto/createEmployee.dto';

@Controller('employees')
export class EmployeesController {
    constructor(private employeeService: EmployeesService) { }


    @Get()
    findAll() {
        return this.employeeService.findAll();
    }

    @Post()
    async create(@Body() body: createEmployeeDto) {
        const newEmployee = await this.employeeService.create(body);
        return { employee: newEmployee, message: "Employee created successfully" }
    }
}

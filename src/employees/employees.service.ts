import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeesService {
    findAll() {
        return { status: 200, employees: [] }
    }
}

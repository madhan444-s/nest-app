import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'

@Schema()
export class Employee {
    @Prop()
    firstName: string

    @Prop()
    lastName: string

    @Prop()
    phone: number

    @Prop({ required: true })
    email: string
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);


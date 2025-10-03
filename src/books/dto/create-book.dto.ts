import { ApiProperty } from "@nestjs/swagger";
import { isNotEmpty, IsString, IsNotEmpty, isString, IsOptional, IsNumber, IsBoolean} from "class-validator";

export class CreateBookDto{
    @ApiProperty({example: "a programmer"})
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({example:'andrew'})
    @IsString()
    @IsNotEmpty()
    author: string;



    @ApiProperty({example:'a classic'})
    @IsString()
    @IsOptional()
    description?: string;


    @ApiProperty({example: 29.99})
    @IsNumber()
    price: number;


    @ApiProperty({example:true, required:false})
    @IsBoolean()
    @IsOptional()
    inStock? : boolean;
}
import {IsString, MinLength} from 'class-validator';
import {Transform} from 'class-transformer';

export class UserDto {

    @Transform(({value}) => {
        if(value === 'Virat') return 'King Kohli';
        return value;
    })

    @IsString()
    @MinLength(3)
    name : string;
    @IsString()
    type : string;
}
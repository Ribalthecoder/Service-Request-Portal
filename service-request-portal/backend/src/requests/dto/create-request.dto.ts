import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { Category, Priority } from '../../../generated/prisma/enums';

export class CreateRequestDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(Category)
  category: Category;

  @IsEnum(Priority)
  priority: Priority;

  @IsString()
  @IsNotEmpty()
  requesterName: string;
}




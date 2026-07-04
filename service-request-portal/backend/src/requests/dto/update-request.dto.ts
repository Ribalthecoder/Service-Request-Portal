import { PartialType } from '@nestjs/mapped-types';
import { CreateRequestDto } from './create-request.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '../../../generated/prisma/enums';

export class UpdateRequestDto extends PartialType(CreateRequestDto) {
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}
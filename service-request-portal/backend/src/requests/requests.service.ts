import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';

@Injectable()
export class RequestsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateRequestDto) {
    return this.prisma.serviceRequest.create({ data: dto });
  }

 findAll(search?: string) {
  return this.prisma.serviceRequest.findMany({
    where: search
      ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { requesterName: { contains: search, mode: 'insensitive' } },
          ],
        }
      : undefined,
    orderBy: { createdAt: 'desc' },
  });
}

  async findOne(id: number) {
    const request = await this.prisma.serviceRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException(`Request #${id} not found`);
    return request;
  }

  async update(id: number, dto: UpdateRequestDto) {
    await this.findOne(id); // throws 404 if missing
    return this.prisma.serviceRequest.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id); // throws 404 if missing
    return this.prisma.serviceRequest.delete({ where: { id } });
  }
}
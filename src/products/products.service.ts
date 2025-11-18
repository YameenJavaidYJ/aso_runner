import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(vendorId?: string, categoryId?: string) {
    return this.prisma.product.findMany({
      where: {
        isAvailable: true,
        ...(vendorId && { vendorId }),
        ...(categoryId && { categoryId }),
      },
      include: {
        vendor: {
          select: {
            id: true,
            businessName: true,
          },
        },
        category: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        vendor: true,
        category: true,
      },
    });
  }
}


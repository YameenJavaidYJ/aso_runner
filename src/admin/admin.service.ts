import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [totalUsers, activeVendors, activeRiders, pendingVendors, pendingRiders] =
      await Promise.all([
        this.prisma.user.count({
          where: { deletedAt: null },
        }),
        this.prisma.vendor.count({
          where: {
            accountStatus: 'ACTIVE',
            verificationStatus: 'APPROVED',
          },
        }),
        this.prisma.rider.count({
          where: {
            accountStatus: 'ACTIVE',
            verificationStatus: 'APPROVED',
          },
        }),
        this.prisma.vendor.count({
          where: { verificationStatus: 'PENDING' },
        }),
        this.prisma.rider.count({
          where: { verificationStatus: 'PENDING' },
        }),
      ]);

    return {
      totalUsers,
      activeVendors,
      activeRiders,
      pendingVendors,
      pendingRiders,
    };
  }
}


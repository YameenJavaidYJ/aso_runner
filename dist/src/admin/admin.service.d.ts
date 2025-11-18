import { PrismaService } from '../database/prisma.service';
export declare class AdminService {
    private prisma;
    constructor(prisma: PrismaService);
    getDashboardStats(): Promise<{
        totalUsers: number;
        activeVendors: number;
        activeRiders: number;
        pendingVendors: number;
        pendingRiders: number;
    }>;
}

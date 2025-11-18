import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getDashboardStats(): Promise<{
        totalUsers: number;
        activeVendors: number;
        activeRiders: number;
        pendingVendors: number;
        pendingRiders: number;
    }>;
}

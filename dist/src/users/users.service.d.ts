import { PrismaService } from '../database/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<{
        customer: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            firstName: string;
            lastName: string;
            dateOfBirth: Date | null;
            profilePicture: string | null;
        } | null;
        vendor: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            userId: string;
            businessName: string;
            ownerName: string;
            logo: string | null;
            banner: string | null;
            verificationStatus: import("@prisma/client").$Enums.VerificationStatus;
            accountStatus: import("@prisma/client").$Enums.VendorStatus;
        } | null;
        rider: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            verificationStatus: import("@prisma/client").$Enums.VerificationStatus;
            accountStatus: import("@prisma/client").$Enums.RiderStatus;
            firstName: string;
            lastName: string;
            dateOfBirth: Date | null;
            emergencyContact: string | null;
            vehicleType: string | null;
            vehiclePlate: string | null;
            vehicleColor: string | null;
        } | null;
        admin: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            firstName: string;
            lastName: string;
            adminRole: import("@prisma/client").$Enums.AdminRole;
        } | null;
    } & {
        role: import("@prisma/client").$Enums.UserRole;
        email: string | null;
        phone: string | null;
        password: string;
        id: string;
        status: import("@prisma/client").$Enums.UserStatus;
        language: import("@prisma/client").$Enums.Language;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findByEmail(email: string): Promise<{
        role: import("@prisma/client").$Enums.UserRole;
        email: string | null;
        phone: string | null;
        password: string;
        id: string;
        status: import("@prisma/client").$Enums.UserStatus;
        language: import("@prisma/client").$Enums.Language;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    } | null>;
    findByPhone(phone: string): Promise<{
        role: import("@prisma/client").$Enums.UserRole;
        email: string | null;
        phone: string | null;
        password: string;
        id: string;
        status: import("@prisma/client").$Enums.UserStatus;
        language: import("@prisma/client").$Enums.Language;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    } | null>;
}

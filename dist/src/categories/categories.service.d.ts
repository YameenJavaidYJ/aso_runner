import { PrismaService } from '../database/prisma.service';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nameFr: string;
        nameEn: string;
        descriptionFr: string | null;
        descriptionEn: string | null;
        icon: string | null;
        image: string | null;
        displayOrder: number;
        isActive: boolean;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        nameFr: string;
        nameEn: string;
        descriptionFr: string | null;
        descriptionEn: string | null;
        icon: string | null;
        image: string | null;
        displayOrder: number;
        isActive: boolean;
    } | null>;
}

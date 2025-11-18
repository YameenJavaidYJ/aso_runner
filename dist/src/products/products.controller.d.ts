import { ProductsService } from './products.service';
export declare class ProductsController {
    private productsService;
    constructor(productsService: ProductsService);
    findAll(vendorId?: string, categoryId?: string): Promise<({
        vendor: {
            id: string;
            businessName: string;
        };
        category: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        vendorId: string;
        categoryId: string;
        price: number;
        unit: string;
        stockQuantity: number | null;
        isAvailable: boolean;
        images: string[];
        preparationNotes: string | null;
    })[]>;
    findOne(id: string): Promise<({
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
        };
        category: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        vendorId: string;
        categoryId: string;
        price: number;
        unit: string;
        stockQuantity: number | null;
        isAvailable: boolean;
        images: string[];
        preparationNotes: string | null;
    }) | null>;
}

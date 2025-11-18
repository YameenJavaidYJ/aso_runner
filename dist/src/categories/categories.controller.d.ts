import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private categoriesService;
    constructor(categoriesService: CategoriesService);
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

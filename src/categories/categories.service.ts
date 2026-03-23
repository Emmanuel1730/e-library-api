import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CategoriesService {
    constructor(private prisma: PrismaService) {}

    create(data: any) {
        return this.prisma.category.create({
            data: {
                name: data.name,
                schoolId: data.schoolId,
            },
        });
    }

    findAll() {
        return this.prisma.category.findMany();
    }
}

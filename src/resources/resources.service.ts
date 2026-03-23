import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.resource.create({
      data: {
        title: data.title,
        description: data.description,
        fileUrl: data.fileUrl,

        // relations
        category: {
          connect: { id: data.categoryId },
        },
        school: {
          connect: { id: data.schoolId },
        },
        uploader: {
          connect: { id: data.userId },
        },
      },
    });
  }

  findAll() {
    return this.prisma.resource.findMany({
      include: {
        category: true,
        school: true,
        uploader: true,
      },
    });
  }
}

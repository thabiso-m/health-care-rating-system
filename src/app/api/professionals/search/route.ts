import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';

    if (query.length < 2) {
      return NextResponse.json([]);
    }

    const professionals = await prisma.healthcareProfessional.findMany({
      where: {
        AND: [
          {
            OR: [
              { fullName: { contains: query, mode: 'insensitive' } },
              { firstName: { contains: query, mode: 'insensitive' } },
              { lastName: { contains: query, mode: 'insensitive' } },
            ],
          },
          { isActive: true },
        ],
      },
      select: {
        id: true,
        fullName: true,
        title: true,
        specialization: true,
      },
      take: 10,
    });

    return NextResponse.json(professionals);
  } catch (error) {
    console.error('Error searching professionals:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

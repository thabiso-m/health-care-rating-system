import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Province } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const province = searchParams.get('province') as Province | null;
    const sortBy = searchParams.get('sortBy') || 'overall';

    const where: any = {
      isActive: true,
      totalRatings: { gt: 0 },
    };

    if (province) {
      where.province = province;
    }

    let orderBy: any = {};
    switch (sortBy) {
      case 'professionalism':
        orderBy = { avgProfessionalism: 'desc' };
        break;
      case 'communication':
        orderBy = { avgCommunication: 'desc' };
        break;
      case 'waitTime':
        orderBy = { avgWaitTime: 'desc' };
        break;
      default:
        orderBy = { overallScore: 'desc' };
    }

    const institutions = await prisma.healthInstitution.findMany({
      where,
      orderBy,
      select: {
        id: true,
        name: true,
        type: true,
        province: true,
        city: true,
        avgProfessionalism: true,
        avgCommunication: true,
        avgWaitTime: true,
        overallScore: true,
        totalRatings: true,
      },
      take: 50,
    });

    return NextResponse.json(institutions);
  } catch (error) {
    console.error('Error fetching institutions:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

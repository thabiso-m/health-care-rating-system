import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const affiliations = await prisma.professionalInstitutionAffiliation.findMany({
      where: {
        professionalId: id,
      },
      include: {
        institution: {
          select: {
            id: true,
            name: true,
            type: true,
            province: true,
            city: true,
          },
        },
      },
      orderBy: {
        isPrimary: 'desc',
      },
    });

    const institutions = affiliations.map((aff) => aff.institution);

    return NextResponse.json(institutions);
  } catch (error) {
    console.error('Error fetching professional institutions:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

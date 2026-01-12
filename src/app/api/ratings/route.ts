import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      professionalId,
      institutionId,
      professionalism,
      communication,
      waitTime,
      comment,
      popiaConsent,
    } = body;

    // Validation
    if (!professionalId || !institutionId) {
      return NextResponse.json(
        { message: 'Professional and institution are required' },
        { status: 400 }
      );
    }

    if (!popiaConsent) {
      return NextResponse.json(
        { message: 'POPIA consent is required' },
        { status: 400 }
      );
    }

    if (
      professionalism < 1 || professionalism > 5 ||
      communication < 1 || communication > 5 ||
      waitTime < 1 || waitTime > 5
    ) {
      return NextResponse.json(
        { message: 'Ratings must be between 1 and 5' },
        { status: 400 }
      );
    }

    // For demo purposes, we'll use a test user
    // In production, this would come from the authenticated session
    const testUser = await prisma.user.findFirst({
      where: { email: 'test@example.com' },
    });

    if (!testUser) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    // Create rating
    const rating = await prisma.rating.create({
      data: {
        userId: testUser.id,
        professionalId,
        institutionId,
        professionalism,
        communication,
        waitTime,
        visitDate: new Date(),
      },
    });

    // Create review if comment provided
    if (comment && comment.trim()) {
      await prisma.review.create({
        data: {
          userId: testUser.id,
          professionalId,
          institutionId,
          comment: comment.trim(),
          popiaConsent,
          isApproved: true, // Auto-approve for demo
        },
      });
    }

    // Update institutional aggregated scores
    await updateInstitutionScores(institutionId);

    return NextResponse.json({ success: true, rating }, { status: 201 });
  } catch (error) {
    console.error('Error creating rating:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function updateInstitutionScores(institutionId: string) {
  const ratings = await prisma.rating.findMany({
    where: { institutionId },
  });

  if (ratings.length === 0) return;

  const avgProfessionalism = 
    ratings.reduce((sum, r) => sum + r.professionalism, 0) / ratings.length;
  const avgCommunication = 
    ratings.reduce((sum, r) => sum + r.communication, 0) / ratings.length;
  const avgWaitTime = 
    ratings.reduce((sum, r) => sum + r.waitTime, 0) / ratings.length;
  const overallScore = 
    (avgProfessionalism + avgCommunication + avgWaitTime) / 3;

  await prisma.healthInstitution.update({
    where: { id: institutionId },
    data: {
      avgProfessionalism,
      avgCommunication,
      avgWaitTime,
      overallScore,
      totalRatings: ratings.length,
    },
  });
}

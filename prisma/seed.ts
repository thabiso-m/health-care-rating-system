import { PrismaClient, Province } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
      password: hashedPassword,
      isVerifiedPatient: true,
      popiaConsent: true,
      popiaConsentDate: new Date(),
      emailVerified: new Date(),
    },
  });

  console.log('✅ Created test user');

  // Create South African Health Institutions
  const institutions = [
    {
      name: 'Netcare Sunninghill Hospital',
      type: 'Private Hospital',
      province: Province.GAUTENG,
      city: 'Sandton',
      address: 'Nanyuki Crescent, Sunninghill',
      phone: '+27 11 806 1500',
    },
    {
      name: 'Chris Hani Baragwanath Academic Hospital',
      type: 'Public Hospital',
      province: Province.GAUTENG,
      city: 'Soweto',
      address: '26 Chris Hani Road, Diepkloof',
      phone: '+27 11 933 0000',
    },
    {
      name: 'Groote Schuur Hospital',
      type: 'Public Hospital',
      province: Province.WESTERN_CAPE,
      city: 'Cape Town',
      address: 'Main Road, Observatory',
      phone: '+27 21 404 9111',
    },
    {
      name: 'Life Healthcare Fourways Hospital',
      type: 'Private Hospital',
      province: Province.GAUTENG,
      city: 'Fourways',
      address: 'Cnr Cedar Road West & Cedar Avenue',
      phone: '+27 11 875 1000',
    },
    {
      name: 'Inkosi Albert Luthuli Central Hospital',
      type: 'Public Hospital',
      province: Province.KWAZULU_NATAL,
      city: 'Durban',
      address: '800 Vusi Mzimela Road, Cato Manor',
      phone: '+27 31 240 1000',
    },
    {
      name: 'Mediclinic Constantiaberg',
      type: 'Private Hospital',
      province: Province.WESTERN_CAPE,
      city: 'Cape Town',
      address: 'Burnham Road, Constantiaberg',
      phone: '+27 21 799 2911',
    },
    {
      name: 'Charlotte Maxeke Johannesburg Academic Hospital',
      type: 'Public Hospital',
      province: Province.GAUTENG,
      city: 'Johannesburg',
      address: '17 Jubilee Road, Parktown',
      phone: '+27 11 488 3000',
    },
    {
      name: 'Netcare Blaauwberg Hospital',
      type: 'Private Hospital',
      province: Province.WESTERN_CAPE,
      city: 'Cape Town',
      address: 'Jip de Jager Drive, Bloubergrant',
      phone: '+27 21 554 9000',
    },
  ];

  const createdInstitutions = [];
  for (const inst of institutions) {
    const institution = await prisma.healthInstitution.create({
      data: inst,
    });
    createdInstitutions.push(institution);
  }

  console.log(`✅ Created ${createdInstitutions.length} health institutions`);

  // Create Healthcare Professionals
  const professionals = [
    {
      firstName: 'Sarah',
      lastName: 'Nkosi',
      fullName: 'Dr. Sarah Nkosi',
      title: 'Dr.',
      specialization: 'General Practitioner',
      hpcsaNumber: 'MP0123456',
    },
    {
      firstName: 'Thabo',
      lastName: 'Molefe',
      fullName: 'Dr. Thabo Molefe',
      title: 'Dr.',
      specialization: 'Cardiologist',
      hpcsaNumber: 'MP0234567',
    },
    {
      firstName: 'Zanele',
      lastName: 'Dlamini',
      fullName: 'Sister Zanele Dlamini',
      title: 'Sister',
      specialization: 'Registered Nurse',
      hpcsaNumber: 'RN0345678',
    },
    {
      firstName: 'Johan',
      lastName: 'van der Merwe',
      fullName: 'Dr. Johan van der Merwe',
      title: 'Dr.',
      specialization: 'Orthopedic Surgeon',
      hpcsaNumber: 'MP0456789',
    },
    {
      firstName: 'Lindiwe',
      lastName: 'Mtshali',
      fullName: 'Dr. Lindiwe Mtshali',
      title: 'Dr.',
      specialization: 'Pediatrician',
      hpcsaNumber: 'MP0567890',
    },
    {
      firstName: 'David',
      lastName: 'Cohen',
      fullName: 'Dr. David Cohen',
      title: 'Dr.',
      specialization: 'Neurologist',
      hpcsaNumber: 'MP0678901',
    },
    {
      firstName: 'Nomsa',
      lastName: 'Khumalo',
      fullName: 'Sister Nomsa Khumalo',
      title: 'Sister',
      specialization: 'Emergency Nurse',
      hpcsaNumber: 'RN0789012',
    },
    {
      firstName: 'Michael',
      lastName: 'Botha',
      fullName: 'Dr. Michael Botha',
      title: 'Dr.',
      specialization: 'Oncologist',
      hpcsaNumber: 'MP0890123',
    },
  ];

  const createdProfessionals = [];
  for (const prof of professionals) {
    const professional = await prisma.healthcareProfessional.create({
      data: prof,
    });
    createdProfessionals.push(professional);
  }

  console.log(`✅ Created ${createdProfessionals.length} healthcare professionals`);

  // Create Professional-Institution Affiliations
  const affiliations = [
    { professionalId: createdProfessionals[0].id, institutionId: createdInstitutions[0].id, isPrimary: true },
    { professionalId: createdProfessionals[0].id, institutionId: createdInstitutions[3].id, isPrimary: false },
    { professionalId: createdProfessionals[1].id, institutionId: createdInstitutions[1].id, isPrimary: true },
    { professionalId: createdProfessionals[2].id, institutionId: createdInstitutions[1].id, isPrimary: true },
    { professionalId: createdProfessionals[3].id, institutionId: createdInstitutions[2].id, isPrimary: true },
    { professionalId: createdProfessionals[4].id, institutionId: createdInstitutions[4].id, isPrimary: true },
    { professionalId: createdProfessionals[5].id, institutionId: createdInstitutions[5].id, isPrimary: true },
    { professionalId: createdProfessionals[6].id, institutionId: createdInstitutions[6].id, isPrimary: true },
    { professionalId: createdProfessionals[7].id, institutionId: createdInstitutions[7].id, isPrimary: true },
  ];

  for (const aff of affiliations) {
    await prisma.professionalInstitutionAffiliation.create({
      data: aff,
    });
  }

  console.log(`✅ Created ${affiliations.length} professional-institution affiliations`);

  // Create sample ratings
  const ratings = [
    {
      userId: user.id,
      professionalId: createdProfessionals[0].id,
      institutionId: createdInstitutions[0].id,
      professionalism: 5,
      communication: 5,
      waitTime: 4,
      visitDate: new Date('2026-01-05'),
    },
    {
      userId: user.id,
      professionalId: createdProfessionals[1].id,
      institutionId: createdInstitutions[1].id,
      professionalism: 4,
      communication: 4,
      waitTime: 3,
      visitDate: new Date('2025-12-20'),
    },
  ];

  for (const rating of ratings) {
    await prisma.rating.create({
      data: rating,
    });
  }

  console.log(`✅ Created ${ratings.length} sample ratings`);

  // Create sample reviews
  const reviews = [
    {
      userId: user.id,
      professionalId: createdProfessionals[0].id,
      institutionId: createdInstitutions[0].id,
      comment: 'Dr. Nkosi was extremely professional and took the time to explain everything clearly. The facility was clean and well-maintained.',
      isApproved: true,
      popiaConsent: true,
    },
    {
      userId: user.id,
      professionalId: createdProfessionals[1].id,
      institutionId: createdInstitutions[1].id,
      comment: 'Dr. Molefe is very knowledgeable. Wait times were a bit long but the care was excellent.',
      isApproved: true,
      popiaConsent: true,
    },
  ];

  for (const review of reviews) {
    await prisma.review.create({
      data: review,
    });
  }

  console.log(`✅ Created ${reviews.length} sample reviews`);

  // Update institutional aggregated scores
  for (const institution of createdInstitutions) {
    const ratingsForInstitution = await prisma.rating.findMany({
      where: { institutionId: institution.id },
    });

    if (ratingsForInstitution.length > 0) {
      const avgProfessionalism = ratingsForInstitution.reduce((sum, r) => sum + r.professionalism, 0) / ratingsForInstitution.length;
      const avgCommunication = ratingsForInstitution.reduce((sum, r) => sum + r.communication, 0) / ratingsForInstitution.length;
      const avgWaitTime = ratingsForInstitution.reduce((sum, r) => sum + r.waitTime, 0) / ratingsForInstitution.length;
      const overallScore = (avgProfessionalism + avgCommunication + avgWaitTime) / 3;

      await prisma.healthInstitution.update({
        where: { id: institution.id },
        data: {
          avgProfessionalism,
          avgCommunication,
          avgWaitTime,
          overallScore,
          totalRatings: ratingsForInstitution.length,
        },
      });
    }
  }

  console.log('✅ Updated institutional aggregated scores');
  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

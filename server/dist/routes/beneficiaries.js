import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { authenticate, authorize } from '../middleware/auth.js';
const r = Router();
const schema = z.object({
    name: z.string().min(2),
    type: z.enum(['CHILD', 'PREGNANT_WOMAN', 'LACTATING_MOTHER']),
    dob: z.coerce.date(),
    gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
    village: z.string().min(2),
    gramPanchayat: z.string().min(2),
    phone: z.string().optional(),
    parentName: z.string().optional(),
    address: z.string().optional(),
    aadhaar: z.string().optional()
});
// Seed default beneficiaries if database is empty
const ensureDefaultBeneficiaries = async () => {
    const count = await prisma.beneficiary.count({ where: { isDeleted: false } });
    if (count > 0)
        return;
    // Find or create default center
    let center = await prisma.center.findFirst();
    if (!center) {
        center = await prisma.center.create({
            data: {
                name: 'Anekal Anganwadi Centre',
                code: 'AWC-KA-001',
                village: 'Anekal',
                gramPanchayat: 'Anekal Town',
                district: 'Bengaluru Urban',
                state: 'Karnataka',
                latitude: 12.7104,
                longitude: 77.6974
            }
        });
    }
    const defaultUsers = await prisma.user.findMany();
    const creatorId = defaultUsers[0]?.id || 'admin-system';
    const defaultList = [
        { registrationNo: 'CC-CH-001', name: 'Aarav Mondal', type: 'CHILD', dob: new Date('2022-03-12'), gender: 'MALE', village: 'Sundargram', gramPanchayat: 'Barasat', nutritionStatus: 'MAM', riskLevel: 'MODERATE', parentName: 'Rina Mondal' },
        { registrationNo: 'CC-CH-002', name: 'Mithi Das', type: 'CHILD', dob: new Date('2021-08-02'), gender: 'FEMALE', village: 'Sundargram', gramPanchayat: 'Barasat', nutritionStatus: 'SAM', riskLevel: 'HIGH', parentName: 'Sunita Das' },
        { registrationNo: 'CC-CH-003', name: 'Rahul Kumar', type: 'CHILD', dob: new Date('2022-01-15'), gender: 'MALE', village: 'Anekal', gramPanchayat: 'Anekal Town', nutritionStatus: 'NORMAL', riskLevel: 'LOW', parentName: 'Priya Kumar' },
        { registrationNo: 'CC-CH-004', name: 'Ananya Patel', type: 'CHILD', dob: new Date('2023-04-10'), gender: 'FEMALE', village: 'Kengeri', gramPanchayat: 'Kengeri Hobli', nutritionStatus: 'NORMAL', riskLevel: 'LOW', parentName: 'Kavita Patel' },
        { registrationNo: 'CC-CH-005', name: 'Priya Sharma', type: 'CHILD', dob: new Date('2021-11-20'), gender: 'FEMALE', village: 'Kazipara', gramPanchayat: 'Barasat North', nutritionStatus: 'MAM', riskLevel: 'MODERATE', parentName: 'Rekha Sharma' },
        { registrationNo: 'CC-PW-001', name: 'Kavita Saha', type: 'PREGNANT_WOMAN', dob: new Date('1998-10-20'), gender: 'FEMALE', village: 'Sundargram', gramPanchayat: 'Barasat', nutritionStatus: 'High Risk', riskLevel: 'HIGH', parentName: 'Ramesh Saha' },
        { registrationNo: 'CC-LM-001', name: 'Nandini Pal', type: 'LACTATING_MOTHER', dob: new Date('1997-02-15'), gender: 'FEMALE', village: 'Sundargram', gramPanchayat: 'Barasat', nutritionStatus: 'Normal', riskLevel: 'LOW', parentName: 'Bikash Pal' }
    ];
    for (const item of defaultList) {
        const b = await prisma.beneficiary.create({
            data: {
                ...item,
                type: item.type,
                gender: item.gender,
                riskLevel: item.riskLevel,
                centerId: center.id,
                createdById: creatorId
            }
        });
        if (item.type === 'CHILD') {
            await prisma.learningAssessment.create({
                data: {
                    beneficiaryId: b.id,
                    alphabet: item.nutritionStatus === 'SAM' ? 25 : 75,
                    numbers: item.nutritionStatus === 'SAM' ? 30 : 80,
                    colors: 70,
                    shapes: 65,
                    animals: 80,
                    fruits: 75,
                    communication: 65,
                    fineMotor: 60,
                    grossMotor: 70,
                    socialSkills: 75,
                    cognitive: 70,
                    memory: 65,
                    problemSolving: 60,
                    creativity: 65,
                    motorSkills: 65
                }
            });
        }
    }
};
r.get('/', authenticate, async (req, res) => {
    await ensureDefaultBeneficiaries();
    const q = String(req.query.q || '');
    const type = req.query.type;
    const page = Math.max(1, Number(req.query.page) || 1);
    const isParent = req.user.role === 'PARENT';
    const where = {
        isDeleted: false,
        ...(type ? { type } : {}),
        ...(isParent
            ? { OR: [{ phone: req.user.phone || '9876543210' }, { parentName: req.user.name }] }
            : {}),
        ...(q ? { OR: [{ name: { contains: q } }, { registrationNo: { contains: q } }, { village: { contains: q } }] } : {})
    };
    const [data, total] = await Promise.all([
        prisma.beneficiary.findMany({
            where,
            skip: (page - 1) * 20,
            take: 20,
            orderBy: { updatedAt: 'desc' },
            include: {
                growthRecords: { orderBy: { recordedAt: 'desc' }, take: 1 },
                learningAssessments: { orderBy: { assessedAt: 'desc' }, take: 1 }
            }
        }),
        prisma.beneficiary.count({ where })
    ]);
    res.json({ data, total, page, pages: Math.ceil(total / 20) });
});
// Create Beneficiary: Super Admin & Worker Only
r.post('/', authenticate, authorize('SUPER_ADMIN', 'WORKER'), async (req, res) => {
    const d = schema.parse(req.body);
    const count = await prisma.beneficiary.count();
    const b = await prisma.beneficiary.create({
        data: {
            ...d,
            registrationNo: `CC-${d.type.slice(0, 2)}-${String(count + 1).padStart(4, '0')}`,
            centerId: req.user.centerId || 'c-001',
            createdById: req.user.id
        }
    });
    res.status(201).json(b);
});
// Get Beneficiary Detail Passport
r.get('/:id', authenticate, async (req, res) => {
    const id = String(req.params.id);
    const b = await prisma.beneficiary.findUnique({
        where: { id },
        include: {
            center: true,
            createdBy: { select: { id: true, name: true, role: true } },
            growthRecords: { orderBy: { recordedAt: 'desc' } },
            learningAssessments: { orderBy: { assessedAt: 'desc' } },
            ancVisits: { orderBy: { visitDate: 'desc' } },
            vaccinations: { orderBy: { dueDate: 'asc' } },
            aiRecommendations: { orderBy: { createdAt: 'desc' } }
        }
    });
    if (!b)
        return res.status(404).json({ error: 'Beneficiary not found' });
    res.json(b);
});
// Soft Delete Beneficiary: Super Admin Only
r.delete('/:id', authenticate, authorize('SUPER_ADMIN'), async (req, res) => {
    const id = String(req.params.id);
    await prisma.beneficiary.update({
        where: { id },
        data: { isDeleted: true }
    });
    res.json({ message: 'Beneficiary removed successfully' });
});
export default r;

import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { z } from 'zod';
import { generateLearningRecommendations, getEducationalAnalytics } from '../lib/ai-engine.js';
const r = Router();
r.use(authenticate);
const assessmentSchema = z.object({
    alphabet: z.number().min(0).max(100).optional().default(0),
    numbers: z.number().min(0).max(100).optional().default(0),
    colors: z.number().min(0).max(100).optional().default(0),
    shapes: z.number().min(0).max(100).optional().default(0),
    animals: z.number().min(0).max(100).optional().default(0),
    fruits: z.number().min(0).max(100).optional().default(0),
    communication: z.number().min(0).max(100).optional().default(0),
    fineMotor: z.number().min(0).max(100).optional().default(0),
    grossMotor: z.number().min(0).max(100).optional().default(0),
    socialSkills: z.number().min(0).max(100).optional().default(0),
    cognitive: z.number().min(0).max(100).optional().default(0),
    memory: z.number().min(0).max(100).optional().default(0),
    problemSolving: z.number().min(0).max(100).optional().default(0),
    creativity: z.number().min(0).max(100).optional().default(0),
    notes: z.string().optional()
});
// Submit 14-Skill Domain Assessment for a Child
r.post('/:id/assessment', authorize('WORKER', 'SUPERVISOR', 'CDPO', 'SUPER_ADMIN'), async (req, res) => {
    const id = String(req.params.id);
    const data = assessmentSchema.parse(req.body);
    const b = await prisma.beneficiary.findUnique({ where: { id } });
    if (!b)
        return res.status(404).json({ error: 'Beneficiary not found' });
    if (b.type !== 'CHILD')
        return res.status(400).json({ error: 'Assessments are only applicable to children (0-6 years).' });
    const fine = data.fineMotor || 0;
    const assessment = await prisma.learningAssessment.create({
        data: {
            beneficiaryId: id,
            alphabet: data.alphabet,
            numbers: data.numbers,
            colors: data.colors,
            shapes: data.shapes,
            animals: data.animals,
            fruits: data.fruits,
            communication: data.communication,
            fineMotor: fine,
            grossMotor: data.grossMotor,
            socialSkills: data.socialSkills,
            cognitive: data.cognitive,
            memory: data.memory,
            problemSolving: data.problemSolving,
            creativity: data.creativity,
            motorSkills: fine,
            notes: data.notes
        }
    });
    const eduAnalytics = await getEducationalAnalytics(id);
    const recs = generateLearningRecommendations(eduAnalytics.weaknesses);
    // Generate learning recommendations as AI recommendation records
    for (const item of recs) {
        await prisma.aIRecommendation.create({
            data: {
                beneficiaryId: id,
                centerId: b.centerId,
                type: 'LEARNING',
                title: `Educational Activity: ${item.category}`,
                recommendation: item.suggestions.join('; '),
                reason: `Targeted intervention based on 14-skill domain assessment (Overall Score: ${eduAnalytics.currentScore}%).`,
                priority: item.priority,
                status: 'PENDING',
                suggestedSteps: item.suggestions
            }
        });
    }
    // Create alert if overall score < 50%
    if (eduAnalytics.currentScore < 50) {
        await prisma.alert.create({
            data: {
                type: 'HIGH_RISK_CHILD',
                level: 'HIGH',
                title: `Educational Support Needed: ${b.name}`,
                message: `Child scored ${eduAnalytics.currentScore}% on 14-skill domain assessment. Targeted AI activities generated.`,
                recommendation: recs.map(r => r.category).join('; '),
                beneficiaryId: id
            }
        });
    }
    res.status(201).json({ message: '14-Skill domain assessment recorded successfully', assessment, analytics: eduAnalytics, recommendations: recs });
});
export default r;

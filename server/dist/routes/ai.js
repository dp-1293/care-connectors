import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { z } from 'zod';
import { getEducationalAnalytics, generateLearningRecommendations, generateNutritionRecommendations, getExplainableRiskPrediction, getPredictiveAnalytics, getAIDashboardInsights, MEDICAL_DISCLAIMER } from '../lib/ai-engine.js';
const r = Router();
r.use(authenticate);
// Get AI Dashboard Insights
r.get('/dashboard-insights', async (req, res) => {
    const role = req.user?.role || 'WORKER';
    const insights = await getAIDashboardInsights(role);
    res.json({ insights, disclaimer: MEDICAL_DISCLAIMER });
});
// Query AI recommendations with filters
r.get('/recommendations', async (req, res) => {
    const beneficiaryId = req.query.beneficiaryId;
    const centerId = req.query.centerId;
    const type = req.query.type;
    const status = req.query.status;
    const where = {};
    if (beneficiaryId)
        where.beneficiaryId = beneficiaryId;
    if (centerId)
        where.centerId = centerId;
    if (type)
        where.type = type;
    if (status)
        where.status = status;
    const recs = await prisma.aIRecommendation.findMany({
        where,
        include: {
            beneficiary: { select: { id: true, name: true, registrationNo: true, type: true, riskLevel: true } },
            actionedBy: { select: { id: true, name: true, role: true } }
        },
        orderBy: { createdAt: 'desc' }
    });
    res.json(recs);
});
// Generate fresh AI recommendations for a beneficiary
r.post('/recommendations', async (req, res) => {
    const schema = z.object({
        beneficiaryId: z.string()
    });
    const { beneficiaryId } = schema.parse(req.body);
    const beneficiary = await prisma.beneficiary.findUnique({
        where: { id: beneficiaryId },
        include: { growthRecords: { orderBy: { recordedAt: 'desc' } } }
    });
    if (!beneficiary) {
        return res.status(404).json({ error: 'Beneficiary not found' });
    }
    const createdRecs = [];
    // Generate AI Nutrition Recommendation
    const nutRecs = generateNutritionRecommendations(beneficiary);
    for (const item of nutRecs) {
        const nutRec = await prisma.aIRecommendation.create({
            data: {
                beneficiaryId,
                centerId: beneficiary.centerId,
                type: item.type,
                title: item.title,
                recommendation: item.description,
                reason: `Generated based on health status (${beneficiary.nutritionStatus}) and risk assessment (${beneficiary.riskLevel}).`,
                priority: item.priority,
                status: 'PENDING',
                suggestedSteps: [item.description]
            }
        });
        createdRecs.push(nutRec);
    }
    // Generate Educational Learning Recommendation for Children
    if (beneficiary.type === 'CHILD') {
        const eduAnalytics = await getEducationalAnalytics(beneficiaryId);
        const learningRecs = generateLearningRecommendations(eduAnalytics.weaknesses);
        for (const item of learningRecs) {
            const eduRec = await prisma.aIRecommendation.create({
                data: {
                    beneficiaryId,
                    centerId: beneficiary.centerId,
                    type: 'LEARNING',
                    title: `Educational Activity: ${item.category}`,
                    recommendation: item.suggestions.join('; '),
                    reason: `Targeted intervention based on learning score analysis (Overall Index: ${eduAnalytics.currentScore}%).`,
                    priority: item.priority,
                    status: 'PENDING',
                    suggestedSteps: item.suggestions
                }
            });
            createdRecs.push(eduRec);
        }
    }
    res.status(201).json({ message: 'AI Recommendations generated successfully', recommendations: createdRecs });
});
// Update AI Recommendation action status & outcome
r.put('/recommendations/:id/action', authorize('SUPER_ADMIN', 'ICDS_OFFICIAL', 'CDPO', 'SUPERVISOR', 'WORKER', 'HEALTHCARE_WORKER'), async (req, res) => {
    const id = String(req.params.id);
    const schema = z.object({
        status: z.enum(['PENDING', 'IN_PROGRESS', 'ACTIONED', 'RESOLVED', 'DISMISSED']),
        actionTaken: z.string().optional(),
        outcome: z.string().optional()
    });
    const { status, actionTaken, outcome } = schema.parse(req.body);
    const updated = await prisma.aIRecommendation.update({
        where: { id },
        data: {
            status,
            actionTaken,
            outcome,
            actionedById: req.user.id
        }
    });
    res.json(updated);
});
// Get Predictive Analytics
r.get('/predictive-analytics', async (_req, res) => {
    const data = await getPredictiveAnalytics();
    res.json(data);
});
// Get Educational Analytics for a specific child
r.get('/education-analytics/:beneficiaryId', async (req, res) => {
    const beneficiaryId = String(req.params.beneficiaryId);
    const analytics = await getEducationalAnalytics(beneficiaryId);
    const learningRecs = generateLearningRecommendations(analytics.weaknesses);
    res.json({ ...analytics, learningRecommendations: learningRecs });
});
// Get Explainable Risk Prediction for a child or pregnant woman
r.get('/risk-prediction/:beneficiaryId', async (req, res) => {
    const beneficiaryId = String(req.params.beneficiaryId);
    const risk = await getExplainableRiskPrediction(beneficiaryId);
    res.json(risk);
});
export default r;

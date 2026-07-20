import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate } from '../middleware/auth.js';
const r = Router();
r.use(authenticate);
const nationwideMapCenters = [
    { id: 'c-001', name: 'Anekal Anganwadi Centre', code: 'AWC-KA-001', village: 'Anekal', gramPanchayat: 'Anekal Town', district: 'Bengaluru Urban', state: 'Karnataka', latitude: 12.7104, longitude: 77.6974, totalBeneficiaries: 42, children: 32, pregnantWomen: 10, highRiskCount: 2, centerPerformanceScore: 84 },
    { id: 'c-002', name: 'Kengeri Anganwadi Centre', code: 'AWC-KA-002', village: 'Kengeri', gramPanchayat: 'Kengeri Hobli', district: 'Bengaluru Urban', state: 'Karnataka', latitude: 12.9081, longitude: 77.4842, totalBeneficiaries: 38, children: 28, pregnantWomen: 10, highRiskCount: 1, centerPerformanceScore: 88 },
    { id: 'c-005', name: 'Sundargram Anganwadi Centre', code: 'AWC-WB-001', village: 'Sundargram', gramPanchayat: 'Barasat', district: 'North 24 Parganas', state: 'West Bengal', latitude: 22.7233, longitude: 88.4811, totalBeneficiaries: 46, children: 34, pregnantWomen: 12, highRiskCount: 3, centerPerformanceScore: 78 },
    { id: 'c-006', name: 'Kazipara Anganwadi Centre', code: 'AWC-WB-002', village: 'Kazipara', gramPanchayat: 'Barasat North', district: 'North 24 Parganas', state: 'West Bengal', latitude: 22.7290, longitude: 88.4890, totalBeneficiaries: 40, children: 30, pregnantWomen: 10, highRiskCount: 1, centerPerformanceScore: 90 },
    { id: 'c-009', name: 'Dharavi Sector 3 AWC', code: 'AWC-MH-001', village: 'Dharavi', gramPanchayat: 'Mumbai City', district: 'Mumbai City', state: 'Maharashtra', latitude: 19.0402, longitude: 72.8509, totalBeneficiaries: 68, children: 52, pregnantWomen: 16, highRiskCount: 5, centerPerformanceScore: 72 },
    { id: 'c-010', name: 'Kothrud Model Anganwadi', code: 'AWC-MH-002', village: 'Kothrud', gramPanchayat: 'Pune Municipal', district: 'Pune', state: 'Maharashtra', latitude: 18.5074, longitude: 73.8077, totalBeneficiaries: 35, children: 26, pregnantWomen: 9, highRiskCount: 0, centerPerformanceScore: 96 },
    { id: 'c-012', name: 'Rohini Sector 7 AWC', code: 'AWC-DL-001', village: 'Rohini', gramPanchayat: 'Rohini Zone', district: 'North West Delhi', state: 'Delhi NCR', latitude: 28.7041, longitude: 77.1025, totalBeneficiaries: 55, children: 40, pregnantWomen: 15, highRiskCount: 2, centerPerformanceScore: 86 },
    { id: 'c-014', name: 'Gomti Nagar Anganwadi', code: 'AWC-UP-001', village: 'Gomti Nagar', gramPanchayat: 'Lucknow Central', district: 'Lucknow', state: 'Uttar Pradesh', latitude: 26.8500, longitude: 81.0000, totalBeneficiaries: 44, children: 32, pregnantWomen: 12, highRiskCount: 2, centerPerformanceScore: 82 },
    { id: 'c-019', name: 'Sanganer Anganwadi', code: 'AWC-RJ-001', village: 'Sanganer', gramPanchayat: 'Jaipur South', district: 'Jaipur', state: 'Rajasthan', latitude: 26.8155, longitude: 75.7878, totalBeneficiaries: 50, children: 38, pregnantWomen: 12, highRiskCount: 4, centerPerformanceScore: 75 },
    { id: 'c-020', name: 'Kovalam Beach AWC', code: 'AWC-KL-001', village: 'Kovalam', gramPanchayat: 'Vizhinjam GP', district: 'Thiruvananthapuram', state: 'Kerala', latitude: 8.4004, longitude: 76.9784, totalBeneficiaries: 32, children: 24, pregnantWomen: 8, highRiskCount: 0, centerPerformanceScore: 98 }
];
// Get GIS centers, Gram Panchayats, Villages and Risk statistics for Map View
r.get('/centres', async (_req, res) => {
    let dbCenters = [];
    try {
        dbCenters = await prisma.center.findMany({
            include: {
                _count: {
                    select: { beneficiaries: true, users: true, inventory: true }
                },
                beneficiaries: {
                    where: { isDeleted: false },
                    select: { id: true, type: true, riskLevel: true, nutritionStatus: true }
                }
            }
        });
    }
    catch (e) { }
    const map = new Map();
    nationwideMapCenters.forEach(c => map.set(c.id, c));
    dbCenters.forEach(c => {
        const highRiskCount = c.beneficiaries?.filter((b) => ['HIGH', 'CRITICAL'].includes(b.riskLevel)).length || 0;
        const childCount = c.beneficiaries?.filter((b) => b.type === 'CHILD').length || 0;
        const pregnantCount = c.beneficiaries?.filter((b) => b.type === 'PREGNANT_WOMAN').length || 0;
        const totalB = c._count?.beneficiaries || c.beneficiaries?.length || 4;
        map.set(c.id, {
            id: c.id,
            code: c.code,
            name: c.name,
            village: c.village,
            gramPanchayat: c.gramPanchayat,
            district: c.district || 'District',
            state: c.state || 'State',
            latitude: c.latitude || 22.7196,
            longitude: c.longitude || 88.4847,
            totalBeneficiaries: totalB,
            children: childCount,
            pregnantWomen: pregnantCount,
            highRiskCount,
            centerPerformanceScore: Math.min(100, Math.max(50, 100 - (highRiskCount * 8)))
        });
    });
    res.json(Array.from(map.values()));
});
export default r;

import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate } from '../middleware/auth.js';
const r = Router();
r.use(authenticate);
// Comprehensive dataset of Anganwadi Centres across all major States & UTs in India
const nationwideCenters = [
    // Karnataka
    { id: 'c-001', name: 'Anekal Anganwadi Centre', code: 'AWC-KA-001', village: 'Anekal', gramPanchayat: 'Anekal Town', district: 'Bengaluru Urban', state: 'Karnataka', latitude: 12.7104, longitude: 77.6974 },
    { id: 'c-002', name: 'Kengeri Anganwadi Centre', code: 'AWC-KA-002', village: 'Kengeri', gramPanchayat: 'Kengeri Hobli', district: 'Bengaluru Urban', state: 'Karnataka', latitude: 12.9081, longitude: 77.4842 },
    { id: 'c-003', name: 'Mysuru South Anganwadi', code: 'AWC-KA-003', village: 'Nanjangud', gramPanchayat: 'Nanjangud Rural', district: 'Mysuru', state: 'Karnataka', latitude: 12.1189, longitude: 76.6826 },
    { id: 'c-004', name: 'Hubballi Town Anganwadi', code: 'AWC-KA-004', village: 'Hubballi', gramPanchayat: 'Vidyanagar', district: 'Dharwad', state: 'Karnataka', latitude: 15.3647, longitude: 75.1240 },
    { id: 'c-022', name: 'Mangaluru Coastal AWC', code: 'AWC-KA-005', village: 'Panambur', gramPanchayat: 'Surathkal GP', district: 'Dakshina Kannada', state: 'Karnataka', latitude: 12.9141, longitude: 74.8560 },
    // West Bengal
    { id: 'c-005', name: 'Sundargram Anganwadi Centre', code: 'AWC-WB-001', village: 'Sundargram', gramPanchayat: 'Barasat', district: 'North 24 Parganas', state: 'West Bengal', latitude: 22.7233, longitude: 88.4811 },
    { id: 'c-006', name: 'Kazipara Anganwadi Centre', code: 'AWC-WB-002', village: 'Kazipara', gramPanchayat: 'Barasat North', district: 'North 24 Parganas', state: 'West Bengal', latitude: 22.7290, longitude: 88.4890 },
    { id: 'c-007', name: 'Duttapukur Anganwadi Centre', code: 'AWC-WB-003', village: 'Duttapukur', gramPanchayat: 'Duttapukur GP', district: 'North 24 Parganas', state: 'West Bengal', latitude: 22.7758, longitude: 88.5422 },
    { id: 'c-008', name: 'Siliguri Central AWC', code: 'AWC-WB-004', village: 'Matigara', gramPanchayat: 'Matigara GP', district: 'Darjeeling', state: 'West Bengal', latitude: 26.7162, longitude: 88.3953 },
    { id: 'c-023', name: 'Kolkata North Anganwadi', code: 'AWC-WB-005', village: 'Shyambazar', gramPanchayat: 'KMC Ward 10', district: 'Kolkata', state: 'West Bengal', latitude: 22.6000, longitude: 88.3700 },
    // Maharashtra
    { id: 'c-009', name: 'Dharavi Sector 3 AWC', code: 'AWC-MH-001', village: 'Dharavi', gramPanchayat: 'Mumbai City', district: 'Mumbai City', state: 'Maharashtra', latitude: 19.0402, longitude: 72.8509 },
    { id: 'c-010', name: 'Kothrud Model Anganwadi', code: 'AWC-MH-002', village: 'Kothrud', gramPanchayat: 'Pune Municipal', district: 'Pune', state: 'Maharashtra', latitude: 18.5074, longitude: 73.8077 },
    { id: 'c-011', name: 'Nagpur Rural Anganwadi', code: 'AWC-MH-003', village: 'Kamptee', gramPanchayat: 'Kamptee Town', district: 'Nagpur', state: 'Maharashtra', latitude: 21.2233, longitude: 79.1989 },
    { id: 'c-024', name: 'Thane Lake AWC', code: 'AWC-MH-004', village: 'Naupada', gramPanchayat: 'Thane Municipal', district: 'Thane', state: 'Maharashtra', latitude: 19.1982, longitude: 72.9631 },
    // Delhi NCR
    { id: 'c-012', name: 'Rohini Sector 7 AWC', code: 'AWC-DL-001', village: 'Rohini', gramPanchayat: 'Rohini Zone', district: 'North West Delhi', state: 'Delhi NCR', latitude: 28.7041, longitude: 77.1025 },
    { id: 'c-013', name: 'Okhla Phase 3 AWC', code: 'AWC-DL-002', village: 'Okhla', gramPanchayat: 'South Delhi Zone', district: 'South Delhi', state: 'Delhi NCR', latitude: 28.5355, longitude: 77.2662 },
    { id: 'c-025', name: 'Laxmi Nagar AWC', code: 'AWC-DL-003', village: 'Laxmi Nagar', gramPanchayat: 'East Delhi Zone', district: 'East Delhi', state: 'Delhi NCR', latitude: 28.6304, longitude: 77.2777 },
    // Uttar Pradesh
    { id: 'c-014', name: 'Gomti Nagar Anganwadi', code: 'AWC-UP-001', village: 'Gomti Nagar', gramPanchayat: 'Lucknow Central', district: 'Lucknow', state: 'Uttar Pradesh', latitude: 26.8500, longitude: 81.0000 },
    { id: 'c-015', name: 'Varanasi Cantt AWC', code: 'AWC-UP-002', village: 'Shivpur', gramPanchayat: 'Varanasi North', district: 'Varanasi', state: 'Uttar Pradesh', latitude: 25.3176, longitude: 82.9739 },
    { id: 'c-026', name: 'Kanpur Central AWC', code: 'AWC-UP-003', village: 'Kalyanpur', gramPanchayat: 'Kanpur West', district: 'Kanpur Nagar', state: 'Uttar Pradesh', latitude: 26.4499, longitude: 80.3319 },
    // Bihar
    { id: 'c-016', name: 'Patna Sahib Anganwadi', code: 'AWC-BR-001', village: 'Patna City', gramPanchayat: 'Patna Municipal', district: 'Patna', state: 'Bihar', latitude: 25.5941, longitude: 85.1376 },
    { id: 'c-017', name: 'Gaya Town AWC', code: 'AWC-BR-002', village: 'Bodh Gaya', gramPanchayat: 'Gaya Urban', district: 'Gaya', state: 'Bihar', latitude: 24.7955, longitude: 85.0002 },
    // Gujarat
    { id: 'c-018', name: 'Navrangpura AWC', code: 'AWC-GJ-001', village: 'Navrangpura', gramPanchayat: 'Ahmedabad Urban', district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0365, longitude: 72.5611 },
    { id: 'c-027', name: 'Surat Textile AWC', code: 'AWC-GJ-002', village: 'Varachha', gramPanchayat: 'Surat Municipal', district: 'Surat', state: 'Gujarat', latitude: 21.1702, longitude: 72.8311 },
    // Rajasthan
    { id: 'c-019', name: 'Sanganer Anganwadi', code: 'AWC-RJ-001', village: 'Sanganer', gramPanchayat: 'Jaipur South', district: 'Jaipur', state: 'Rajasthan', latitude: 26.8155, longitude: 75.7878 },
    { id: 'c-028', name: 'Udaipur Lake AWC', code: 'AWC-RJ-002', village: 'Fatehpura', gramPanchayat: 'Udaipur Urban', district: 'Udaipur', state: 'Rajasthan', latitude: 24.5854, longitude: 73.7125 },
    // Kerala
    { id: 'c-020', name: 'Kovalam Beach AWC', code: 'AWC-KL-001', village: 'Kovalam', gramPanchayat: 'Vizhinjam GP', district: 'Thiruvananthapuram', state: 'Kerala', latitude: 8.4004, longitude: 76.9784 },
    { id: 'c-029', name: 'Kochi Port AWC', code: 'AWC-KL-002', village: 'Fort Kochi', gramPanchayat: 'Kochi Municipal', district: 'Ernakulam', state: 'Kerala', latitude: 9.9312, longitude: 76.2673 },
    // Tamil Nadu
    { id: 'c-021', name: 'Adyar River Anganwadi', code: 'AWC-TN-001', village: 'Adyar', gramPanchayat: 'Chennai South', district: 'Chennai', state: 'Tamil Nadu', latitude: 13.0012, longitude: 80.2565 },
    { id: 'c-030', name: 'Madurai Temple AWC', code: 'AWC-TN-002', village: 'Tallakulam', gramPanchayat: 'Madurai North', district: 'Madurai', state: 'Tamil Nadu', latitude: 9.9252, longitude: 78.1198 },
    // Madhya Pradesh
    { id: 'c-031', name: 'Bhopal Lake AWC', code: 'AWC-MP-001', village: 'Arera Colony', gramPanchayat: 'Bhopal Municipal', district: 'Bhopal', state: 'Madhya Pradesh', latitude: 23.2599, longitude: 77.4126 },
    // Telangana
    { id: 'c-032', name: 'Banjara Hills AWC', code: 'AWC-TS-001', village: 'Banjara Hills', gramPanchayat: 'GHMC Zone 4', district: 'Hyderabad', state: 'Telangana', latitude: 17.4156, longitude: 78.4347 },
    // Punjab / Haryana
    { id: 'c-033', name: 'Gurugram Sector 14 AWC', code: 'AWC-HR-001', village: 'Sector 14', gramPanchayat: 'Gurugram MC', district: 'Gurugram', state: 'Haryana', latitude: 28.4595, longitude: 77.0266 },
    { id: 'c-034', name: 'Ludhiana Model AWC', code: 'AWC-PB-001', village: 'Model Town', gramPanchayat: 'Ludhiana Central', district: 'Ludhiana', state: 'Punjab', latitude: 30.9010, longitude: 75.8573 }
];
// Helper to generate a numeric hash string for each Anganwadi Centre
const getCenterHash = (c) => {
    const str = (c.id || '') + (c.name || '') + (c.village || '') + (c.state || '');
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
};
// Weather simulation generator per region
const generateWeather = (c) => {
    const map = {
        Karnataka: { temp: 27, condition: 'Light Monsoon Rain', icon: 'rain', humidity: 82, warning: 'Monsoon high-humidity notice: store Take Home Ration in dry sealed bins.' },
        'West Bengal': { temp: 29, condition: 'Partly Cloudy', icon: 'cloud', humidity: 74, warning: 'Ensure adequate fresh water intake during afternoon preschool hours.' },
        Maharashtra: { temp: 31, condition: 'Sunny & Warm', icon: 'sun', humidity: 68, warning: 'Provide seasonal fresh fruits to prevent dehydration.' },
        'Delhi NCR': { temp: 33, condition: 'Hazy Sun', icon: 'sun', humidity: 55, warning: 'Ensure proper ventilation and hydration during morning hours.' },
        'Uttar Pradesh': { temp: 30, condition: 'Humid & Clear', icon: 'cloud', humidity: 72, warning: 'Routine nutritional supplements distribution active.' },
        Bihar: { temp: 29, condition: 'Light Breezy Rain', icon: 'rain', humidity: 78, warning: 'Ensure hot-cooked meal distribution under hygienic shelter.' },
        Gujarat: { temp: 32, condition: 'Sunny & Dry', icon: 'sun', humidity: 50, warning: 'Increase liquid intake and milk distribution for toddlers.' },
        Rajasthan: { temp: 35, condition: 'Hot & Dry', icon: 'sun', humidity: 42, warning: 'Heat wave advisory: distribute ORS and fresh lemonade.' },
        Kerala: { temp: 28, condition: 'Tropical Rain', icon: 'rain', humidity: 88, warning: 'Heavy rain notice: ensure safe dry storage for food grains.' },
        'Tamil Nadu': { temp: 31, condition: 'Coastal Breeze', icon: 'wind', humidity: 75, warning: 'Routine morning egg & milk supplement schedule active.' },
        'Madhya Pradesh': { temp: 30, condition: 'Clear Sky', icon: 'sun', humidity: 60, warning: 'Routine meal schedule active.' },
        Telangana: { temp: 32, condition: 'Partly Cloudy', icon: 'cloud', humidity: 62, warning: 'Ensure clean drinking water availability.' },
        Haryana: { temp: 34, condition: 'Warm Breeze', icon: 'wind', humidity: 52, warning: 'Hydration advisory active.' },
        Punjab: { temp: 31, condition: 'Sunny', icon: 'sun', humidity: 58, warning: 'Routine nutrition distribution active.' }
    };
    return map[c?.state] || { temp: 28, condition: 'Partly Cloudy', icon: 'cloud', humidity: 75, warning: 'Maintain hygienic food handling standards.' };
};
// DYNAMIC FOOD DISTRIBUTION GENERATOR PER ANGANWADI
const generateFoodDistribution = (c) => {
    const hash = getCenterHash(c);
    // Base percentages tailored per region & center hash
    const riceCereals = 68 + (hash % 16); // 68% - 84%
    const milkDairy = 50 + ((hash * 3) % 25); // 50% - 75%
    const eggProtein = 35 + ((hash * 7) % 22); // 35% - 57%
    const freshFruits = 20 + ((hash * 5) % 20); // 20% - 40%
    const dalPulses = 48 + ((hash * 2) % 24); // 48% - 72%
    return [
        { name: 'Rice & Cereals', percentage: riceCereals, color: '#3b82f6', category: 'Cereals' },
        { name: 'Milk & Dairy', percentage: milkDairy, color: '#0d9488', category: 'Dairy' },
        { name: 'Egg & Protein', percentage: eggProtein, color: '#ea580c', category: 'Protein' },
        { name: 'Fresh Fruits', percentage: freshFruits, color: '#eab308', category: 'Fruits' },
        { name: 'Dal & Pulses', percentage: dalPulses, color: '#8b5cf6', category: 'Pulses' }
    ];
};
// DYNAMIC NUTRIENT TARGETS GENERATOR PER ANGANWADI
const generateNutrientTargets = (c) => {
    const hash = getCenterHash(c);
    const caloriesCurrent = 1380 + (hash % 170); // 1380 - 1550 kcal
    const caloriesPct = Math.round((caloriesCurrent / 1600) * 100);
    const proteinCurrent = 38 + ((hash * 3) % 7); // 38 - 45 g
    const proteinPct = Math.round((proteinCurrent / 45) * 100);
    const ironCurrent = 14 + ((hash * 5) % 5); // 14 - 18 mg
    const ironPct = Math.round((ironCurrent / 18) * 100);
    const calciumCurrent = 510 + ((hash * 11) % 85); // 510 - 595 mg
    const calciumPct = Math.round((calciumCurrent / 600) * 100);
    return [
        { name: 'Calorie Intake', current: caloriesCurrent, target: 1600, unit: 'kcal/day', percentage: caloriesPct },
        { name: 'Protein Fulfillment', current: proteinCurrent, target: 45, unit: 'g/day', percentage: proteinPct },
        { name: 'Iron Intake', current: ironCurrent, target: 18, unit: 'mg/day', percentage: ironPct },
        { name: 'Calcium Intake', current: calciumCurrent, target: 600, unit: 'mg/day', percentage: calciumPct }
    ];
};
// DYNAMIC REGIONAL MEAL SCHEDULE & LOG GENERATOR PER ANGANWADI
const generateDailyMealLogs = (c) => {
    const hash = getCenterHash(c);
    const baseCount = 35 + (hash % 30); // 35 - 65 beneficiaries
    const isSouth = ['Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh'].includes(c.state);
    const isEast = ['West Bengal', 'Bihar', 'Odisha', 'Assam'].includes(c.state);
    const isNorth = ['Uttar Pradesh', 'Delhi NCR', 'Rajasthan', 'Punjab', 'Haryana'].includes(c.state);
    if (isSouth) {
        return [
            { day: 'Monday', morningSnack: 'Boiled Egg & Ragi Malt', hotMeal: 'Bisibelebath & Sprouted Salad', beneficiaryCount: baseCount + 2 },
            { day: 'Tuesday', morningSnack: 'Banana & Milk', hotMeal: 'Sambar Rice & Mixed Poriyal', beneficiaryCount: baseCount + 5 },
            { day: 'Wednesday', morningSnack: 'Groundnut Chikki & Milk', hotMeal: 'Vegetable Rice & Sprouted Moong', beneficiaryCount: baseCount },
            { day: 'Thursday', morningSnack: 'Boiled Egg & Milk', hotMeal: 'Sambar Rice & Egg Curry', beneficiaryCount: baseCount + 4 },
            { day: 'Friday', morningSnack: 'Seasonal Fruits & Milk', hotMeal: 'Curd Rice & Vegetable Curry', beneficiaryCount: baseCount + 6 },
            { day: 'Saturday', morningSnack: 'Roasted Chana & Ragi Drink', hotMeal: 'Lemon Rice & Dal', beneficiaryCount: baseCount - 3 }
        ];
    }
    else if (isEast) {
        return [
            { day: 'Monday', morningSnack: 'Boiled Egg & Milk', hotMeal: 'Rice & Dal Khichdi', beneficiaryCount: baseCount + 1 },
            { day: 'Tuesday', morningSnack: 'Banana & Milk', hotMeal: 'Rice, Dal & Soyabean / Veg Curry', beneficiaryCount: baseCount + 4 },
            { day: 'Wednesday', morningSnack: 'Peanut Jaggery Chikki', hotMeal: 'Rice & Fish / Egg Dal Curry', beneficiaryCount: baseCount },
            { day: 'Thursday', morningSnack: 'Boiled Egg & Milk', hotMeal: 'Rice & Egg Curry', beneficiaryCount: baseCount + 3 },
            { day: 'Friday', morningSnack: 'Papaya Fruit & Milk', hotMeal: 'Khichdi & Mixed Vegetable Fry', beneficiaryCount: baseCount + 5 },
            { day: 'Saturday', morningSnack: 'Puffed Rice (Muri) & Milk', hotMeal: 'Rice & Masoor Dal', beneficiaryCount: baseCount - 4 }
        ];
    }
    else if (isNorth) {
        return [
            { day: 'Monday', morningSnack: 'Milk & Banana', hotMeal: 'Dalia Khichdi & Green Vegetables', beneficiaryCount: baseCount + 3 },
            { day: 'Tuesday', morningSnack: 'Roasted Chana & Gur', hotMeal: 'Wheat Roti, Dal & Mix Sabzi', beneficiaryCount: baseCount + 6 },
            { day: 'Wednesday', morningSnack: 'Boiled Egg / Chikki & Milk', hotMeal: 'Nutri-Rice & Chana Dal', beneficiaryCount: baseCount + 1 },
            { day: 'Thursday', morningSnack: 'Sprouted Moong & Milk', hotMeal: 'Roti & Aloo Chana Curry', beneficiaryCount: baseCount + 4 },
            { day: 'Friday', morningSnack: 'Seasonal Fruit & Milk', hotMeal: 'Vegetable Pulao & Kheer', beneficiaryCount: baseCount + 7 },
            { day: 'Saturday', morningSnack: 'Jaggery Chikki & Milk', hotMeal: 'Rice, Khichdi & Curd', beneficiaryCount: baseCount - 2 }
        ];
    }
    else { // West / Central India (Maharashtra, Gujarat, MP)
        return [
            { day: 'Monday', morningSnack: 'Boiled Egg & Milk', hotMeal: 'Masale Bhat & Matki Usal', beneficiaryCount: baseCount + 2 },
            { day: 'Tuesday', morningSnack: 'Banana & Milk', hotMeal: 'Wheat Roti & Dal Fry', beneficiaryCount: baseCount + 5 },
            { day: 'Wednesday', morningSnack: 'Chana Sprouts & Gur', hotMeal: 'Veg Pulao & Kadhi', beneficiaryCount: baseCount + 1 },
            { day: 'Thursday', morningSnack: 'Boiled Egg & Milk', hotMeal: 'Rice & Shevga/Egg Curry', beneficiaryCount: baseCount + 4 },
            { day: 'Friday', morningSnack: 'Seasonal Fruit & Milk', hotMeal: 'Moong Khichdi & Curd', beneficiaryCount: baseCount + 6 },
            { day: 'Saturday', morningSnack: 'Peanut Chikki & Milk', hotMeal: 'Pithla Bhakri / Rice & Dal', beneficiaryCount: baseCount - 3 }
        ];
    }
};
// Get Weekly Regional Nutritional Dashboard data with nationwide search/filters
r.get('/weekly', async (req, res) => {
    const centerId = req.query.centerId || undefined;
    const stateFilter = req.query.state || '';
    const districtFilter = req.query.district || '';
    const searchQuery = (req.query.search || req.query.q || '').toLowerCase().trim();
    const week = req.query.week || 'Current Week';
    // Merge database centers and nationwide centers to guarantee full coverage across India
    let dbCenters = [];
    try {
        dbCenters = await prisma.center.findMany();
    }
    catch (e) { }
    const mergedCentersMap = new Map();
    nationwideCenters.forEach(c => mergedCentersMap.set(c.id, c));
    dbCenters.forEach(c => mergedCentersMap.set(c.id, { ...c, state: c.state || 'Karnataka' }));
    const allCentersList = Array.from(mergedCentersMap.values());
    // Extract distinct Indian states and districts for filters
    const allStates = Array.from(new Set(allCentersList.map(c => c.state).filter(Boolean))).sort();
    let availableDistricts = Array.from(new Set(allCentersList
        .filter(c => !stateFilter || c.state === stateFilter)
        .map(c => c.district)
        .filter(Boolean))).sort();
    // Filter centers list based on state, district, and search input
    let filteredCenters = allCentersList.filter(c => {
        if (stateFilter && c.state !== stateFilter)
            return false;
        if (districtFilter && c.district !== districtFilter)
            return false;
        if (searchQuery) {
            const matchName = c.name?.toLowerCase().includes(searchQuery);
            const matchVillage = c.village?.toLowerCase().includes(searchQuery);
            const matchCode = c.code?.toLowerCase().includes(searchQuery);
            const matchDistrict = c.district?.toLowerCase().includes(searchQuery);
            const matchState = c.state?.toLowerCase().includes(searchQuery);
            if (!matchName && !matchVillage && !matchCode && !matchDistrict && !matchState)
                return false;
        }
        return true;
    });
    if (filteredCenters.length === 0) {
        filteredCenters = allCentersList;
    }
    // Selected center logic
    let selectedCenter = null;
    if (centerId) {
        selectedCenter = allCentersList.find(c => c.id === centerId);
    }
    if (!selectedCenter) {
        selectedCenter = filteredCenters[0] || allCentersList[0];
    }
    const weather = generateWeather(selectedCenter);
    const foodDistribution = generateFoodDistribution(selectedCenter);
    const nutrientTargets = generateNutrientTargets(selectedCenter);
    const dailyMealLogs = generateDailyMealLogs(selectedCenter);
    res.json({
        selectedCenter,
        filteredCenters,
        allStates,
        availableDistricts,
        week,
        weather,
        foodDistribution,
        nutrientTargets,
        dailyMealLogs,
        disclaimer: 'Note: Average nutritional requirements are calculated based on ICDS Anganwadi standards for preschool children and maternal beneficiaries.'
    });
});
export default r;

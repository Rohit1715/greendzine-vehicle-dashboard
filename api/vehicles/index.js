import clientPromise from '../config/db.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const client = await clientPromise;
    const db = client.db('vehicleDashboard');
    const vehiclesCollection = db.collection('vehicles');

    // Get all vehicles or create sample data if empty
    let vehicles = await vehiclesCollection.find({}).toArray();

    if (vehicles.length === 0) {
      // Insert sample vehicle data
      const sampleVehicles = [
        {
          vehicleId: 'VH001',
          vehicleName: 'Toyota Camry',
          status: 'Active',
          location: 'New York',
          speed: 65,
          fuelLevel: 75,
          temperature: 22,
          mileage: 45000,
          lastService: new Date('2025-12-15'),
          performanceData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            speed: [45, 52, 48, 65, 58, 62],
            fuel: [80, 70, 75, 65, 72, 68],
          },
        },
        {
          vehicleId: 'VH002',
          vehicleName: 'Honda Accord',
          status: 'Active',
          location: 'Los Angeles',
          speed: 72,
          fuelLevel: 60,
          temperature: 24,
          mileage: 38000,
          lastService: new Date('2025-11-20'),
          performanceData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            speed: [50, 55, 60, 72, 68, 70],
            fuel: [75, 65, 60, 55, 58, 60],
          },
        },
        {
          vehicleId: 'VH003',
          vehicleName: 'Ford Explorer',
          status: 'Maintenance',
          location: 'Chicago',
          speed: 0,
          fuelLevel: 85,
          temperature: 20,
          mileage: 52000,
          lastService: new Date('2026-01-05'),
          performanceData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            speed: [40, 45, 42, 0, 0, 0],
            fuel: [90, 88, 86, 85, 85, 85],
          },
        },
        {
          vehicleId: 'VH004',
          vehicleName: 'Tesla Model 3',
          status: 'Active',
          location: 'San Francisco',
          speed: 80,
          fuelLevel: 92,
          temperature: 21,
          mileage: 28000,
          lastService: new Date('2025-10-10'),
          performanceData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            speed: [60, 65, 70, 75, 78, 80],
            fuel: [95, 94, 93, 92, 92, 92],
          },
        },
      ];

      await vehiclesCollection.insertMany(sampleVehicles);
      vehicles = sampleVehicles;
    }

    return res.status(200).json({ vehicles });
  } catch (error) {
    console.error('Get vehicles error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const { v4: uuidv4 } = require('uuid');

// In-memory "database" for vehicles
let vehicles = [
  {
    id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
    name: 'Main Truck',
    type: 'truck',
    license_plate: 'ABC-1234',
    maintenance_schedule: { last_service_date: '2023-01-15' },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'f0e9d8c7-b6a5-4321-fedc-ba9876543210',
    name: 'Tractor #2',
    type: 'tractor',
    license_plate: 'XYZ-9876',
    maintenance_schedule: { next_service_km: 150000 },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const db = {
  vehicles: {
    findAll: async () => {
      return vehicles;
    },
    findById: async (id) => {
      return vehicles.find((v) => v.id === id);
    },
    create: async (data) => {
      const newVehicle = {
        id: uuidv4(),
        ...data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      vehicles.push(newVehicle);
      return newVehicle;
    },
    update: async (id, data) => {
      const index = vehicles.findIndex((v) => v.id === id);
      if (index === -1) {
        return null;
      }
      vehicles[index] = {
        ...vehicles[index],
        ...data,
        updated_at: new Date().toISOString(),
      };
      return vehicles[index];
    },
    remove: async (id) => {
      const index = vehicles.findIndex((v) => v.id === id);
      if (index === -1) {
        return null;
      }
      const [removedVehicle] = vehicles.splice(index, 1);
      return removedVehicle;
    },
  },
};

module.exports = db;

import React, { useState, useEffect } from 'react';
import { getVehicles, Vehicle } from '../services/api';

const VehicleListPage: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const data = await getVehicles();
        setVehicles(data);
        setError(null);
      } catch (err) {
        setError('Failed to load vehicles. Is the backend server running?');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return <div>Loading vehicles...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <div>
      <h1>Fleet Management</h1>
      <h2>Vehicle List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>Type</th>
            <th style={{ border: '1px solid black', padding: '8px' }}>License Plate</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.length > 0 ? (
            vehicles.map((vehicle) => (
              <tr key={vehicle.id}>
                <td style={{ border: '1px solid black', padding: '8px' }}>{vehicle.name}</td>
                <td style={{ border: '1px solid black', padding: '8px' }}>{vehicle.type}</td>
                <td style={{ border: '1px solid black', padding: '8px' }}>{vehicle.license_plate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} style={{ textAlign: 'center', padding: '8px' }}>
                No vehicles found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VehicleListPage;

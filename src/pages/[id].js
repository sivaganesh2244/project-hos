import { useRouter } from 'next/router';
import patientsdata from '../api/patentsdata.json';

export default function PatientDetails() {
  const router = useRouter();
  const { id } = router.query;

  // Find patient by id
  const patient = patientsdata.find((p) => p.id.toString() === id);

  if (!patient) {
    return <h2>Patient not found</h2>;
  }

  return (
    <div>
      <h1>Patient Details</h1>
      <h2>{patient.name}</h2>
      <p>Age: {patient.age}</p>
      <p>Condition: {patient.condition}</p>
    </div>
  );
}

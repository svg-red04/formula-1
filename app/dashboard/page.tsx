import Card from '@/components/Card';
import { FaMapMarkedAlt, FaHistory, FaUserFriends, FaRobot } from 'react-icons/fa';

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-white">F1 AI Hub</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          href="/dashboard/live-map"
          title="Live & Mappa Circuito"
          description="Visualizza la sagoma del circuito e il movimento delle monoposto in tempo reale."
          icon={<FaMapMarkedAlt />}
        />
        <Card
          href="/dashboard/past-races"
          title="Gare Passate"
          description="Seleziona stagione, GP e visualizza prove libere, qualifiche e gara."
          icon={<FaHistory />}
        />
        <Card
          href="/dashboard/drivers"
          title="Piloti & Classifiche"
          description="Classifiche piloti e costruttori, schede pilota dettagliate."
          icon={<FaUserFriends />}
        />
        <Card
          href="/dashboard/prediction"
          title="AI Prediction"
          description="Previsioni per il prossimo GP generate da Gemini."
          icon={<FaRobot />}
        />
      </div>
    </div>
  );
}

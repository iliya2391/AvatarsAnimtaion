import ProviderCard from "./components/ProviderCard";
import avatar1 from "../public/avatars/Female Character Waving.json";
import avatar2 from "../public/avatars/Yay Jump.json";

const providers = [
  {
    id: 1,
    name: "Vlad",
    service: "Doctor",
    avatar: avatar1,
  },
  {
    id: 2,
    name: "Anna",
    service: "Lawyer",
    avatar: avatar2,
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">List of workers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providers.map((p) => (
          <ProviderCard key={p.id} provider={p} />
        ))}
      </div>
    </div>
  );
}

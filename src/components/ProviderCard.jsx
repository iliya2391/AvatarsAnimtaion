import Lottie from "react-lottie-player";

export default function ProviderCard({ provider }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow flex items-center gap-4">
      <Lottie
        loop
        play
        animationData={provider.avatar}
        style={{ width: 100, height: 100 }}
      />
      <div>
        <h2 className="font-semibold text-lg">{provider.name}</h2>
        <p className="text-gray-600">{provider.service}</p>
      </div>
    </div>
  );
}

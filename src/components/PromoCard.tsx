
interface PromoCardProps {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage: string;
}

const PromoCard: React.FC<PromoCardProps> = ({ title, description, buttonText, backgroundImage }) => (
  <div
    className="rounded-xl shadow-lg text-center text-black p-20 m-4 bg-cover bg-center relative hover:scale-105 transition-transform duration-300"
    style={{
      backgroundImage: `linear-gradient(rgba(10, 186, 181, 0.8), rgba(10, 186, 180, 0.59)), url(${backgroundImage})`,
    }}
  >
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="mb-6">{description}</p>
    <button className="bg-black text-white font-semibold px-6 py-3 rounded-full hover:bg-gray-800 transition">
      {buttonText}
    </button>
  </div>
);

export default PromoCard;

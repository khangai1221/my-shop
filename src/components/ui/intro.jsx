import { Button } from "@/components/ui/button";

export default function Intro() {
  return (
    <div className="flex items-start max-w-6xl mx-auto p-6 gap-6">
      {/* Left: Heading and paragraph */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Heading</h1>
        <p className="text-gray-500 text-base leading-6">
          Shop the latest trends and find the perfect items for your lifestyle.
          Quality products at competitive pricees.
        </p>
      </div>

      {/* Right: Images */}
      <div className="grid grid-cols-3 gap-4">
        <img
          src="../img/camera-stand.png"
          alt="1"
          className="w-32 h-32 object-cover rounded-lg"
        />
        <img
          src="/image2.jpg"
          alt="2"
          className="w-32 h-32 object-cover rounded-lg"
        />
        <img
          src="/image3.jpg"
          alt="3"
          className="w-32 h-32 object-cover rounded-lg"
        />
        <img
          src="/image4.jpg"
          alt="4"
          className="w-32 h-32 object-cover rounded-lg"
        />
        <img
          src="/image5.jpg"
          alt="5"
          className="w-32 h-32 object-cover rounded-lg"
        />
        <img
          src="/image6.jpg"
          alt="6"
          className="w-32 h-32 object-cover rounded-lg"
        />
      </div>
    </div>
  );
}

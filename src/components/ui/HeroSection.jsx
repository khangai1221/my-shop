function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center bg-gray-50 mb-16 px-28 py-12 w-full h-[917px]">
      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-5xl font-extrabold text-black mb-6 leading-tight">
          Discover Amazing Products
        </h1>
        <p className="text-gray-600 text-xl">
          Explore our wide range of products carefully curated just for you.
        </p>
      </div>
      <div className="md:w-1/2 flex justify-end">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <img
              src="/img/camera-stand.png"
              alt="Product 1"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/plant.png"
              alt="Product 2"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/black.png"
              alt="Product 3"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
          <div className="flex gap-4 -ml-10">
            <img
              src="/img/perfum.png"
              alt="Product 4"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/1.png"
              alt="Product 5"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/speaker.png"
              alt="Product 6"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
          <div className="flex gap-4">
            <img
              src="/img/mac.png"
              alt="Product 7"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/dress.png"
              alt="Product 8"
              className="w-52 h-52 object-cover rounded-lg"
            />
            <img
              src="/img/bat.png"
              alt="Product 9"
              className="w-52 h-52 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

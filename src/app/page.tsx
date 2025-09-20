import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-100 text-center">
      {/* Home Section */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-5xl font-bold text-blue-800 mb-4">
          Welcome to School Bags Store
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          Discover high-quality, stylish, and durable school bags for students of all ages.
          Perfect for school, college, and everyday use.
        </p>
        <Image
          src="/bag.jpg"
          alt="School Bag"
          width={500}
          height={400}
          className="rounded-lg shadow-lg mb-8"
        />
      </section>

      {/* About Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">About Us</h2>
        <p className="text-lg text-gray-700 max-w-2xl">
          Welcome to <span className="font-semibold">School Bags Store</span>, your
          trusted place to find high-quality, durable, and stylish school bags.
          Our mission is to provide bags that are not only spacious and comfortable
          but also affordable and trendy. We believe that a great bag helps students
          stay organized and confident every day.
        </p>
      </section>

      {/* Contact Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">Contact Us</h2>
        <p className="text-lg text-gray-700 mb-2">
          📧 Email: support@schoolbagsstore.com
        </p>
        <p className="text-lg text-gray-700 mb-2">
          📞 Phone: +92 300 1234567
        </p>
        <p className="text-lg text-gray-700">
          📍 Address: Main Market, Lahore, Pakistan
        </p>
      </section>
    </div>
  );
}

'use client';

export function Demo() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-white mb-4">
          See It In Action
        </h2>

        <p className="text-center text-gray-400 mb-10">
          Watch how your product works in real time
        </p>

        {/* Video Container */}
        <div className="rounded-xl overflow-hidden border border-gray-700 aspect-video bg-black shadow-lg">

          <video
            className="w-full h-full object-cover"
            controls
            preload="metadata"
            playsInline
          >
            <source src="/video2.webm" type="video/webm" />

            {/* fallback message */}
            Your browser does not support the video tag.
          </video>

        </div>

      </div>

    </section>
  );
}
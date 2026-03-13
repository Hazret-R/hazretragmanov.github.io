import Header from '@/components/Header';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="w-full bg-gray-950">
      <Header />
      
      {/* Hazret Section */}
      <section id="hazret" className="min-h-screen w-full px-8 py-20 flex flex-col items-center justify-center bg-gray-850">
        <div className="flex flex-col items-center gap-12 max-w-4xl">
          <div>
            <Image
              src="/placeholder.jpg"
              width={300}
              height={300}
              alt="Picture of the author"
              className="rounded-full border-4 border-cyan-500 tilt-animate"
            />
          </div>
          
          <div className="text-center space-y-6">
            <div>
              <h1 className="text-6xl font-bold mb-4 text-white">Hazret Ragmanov</h1>
              <p className="text-3xl text-cyan-400 font-semibold h-16 flex items-center justify-center">
                <span className="typing-text">Software Developer</span>
              </p>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed mt-8">
              I'm a passionate software developer dedicated to creating elegant solutions to complex problems. With a strong foundation in modern web technologies and a commitment to clean code, I build applications that are both functional and user-friendly.
            </p>
            
            <div className="flex gap-4 justify-center mt-12">
                <button className="px-8 py-3 border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white font-semibold rounded-lg transition-all duration-300 shadow-s shadow-cyan-500/25 hover:shadow-cyan-500/50">
                Download CV
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Opleiding Section */}
      <section id="opleiding" className="min-h-screen w-full px-8 py-20 flex flex-col items-center justify-center bg-gray-900">
        <h2 className="text-4xl font-bold mb-6 text-white">Education</h2>
        <p className="max-w-2xl text-lg text-gray-300 text-center">My educational background and qualifications.</p>
      </section>
      
      {/* Werkervaring Section */}
      <section id="werkervaring" className="min-h-screen w-full px-8 py-20 flex flex-col items-center justify-center bg-gray-850">
        <h2 className="text-4xl font-bold mb-6 text-white">Work Experience</h2>
        <p className="max-w-2xl text-lg text-gray-300 text-center">My professional experience and career journey.</p>
      </section>
      
      {/* Projecten Section */}
      <section id="projecten" className="min-h-screen w-full px-8 py-20 flex flex-col items-center justify-center bg-gray-900">
        <h2 className="text-4xl font-bold mb-6 text-white">Projects</h2>
        <p className="max-w-2xl text-lg text-gray-300 text-center">Interesting projects I've worked on.</p>
      </section>
      
      {/* Vaardigheden Section */}
      <section id="vaardigheden" className="min-h-screen w-full px-8 py-20 flex flex-col items-center justify-center bg-gray-850">
        <h2 className="text-4xl font-bold mb-6 text-white">Skills</h2>
        <p className="max-w-2xl text-lg text-gray-300 text-center">Technical skills and expertise.</p>
      </section>
    </div>
  );
}

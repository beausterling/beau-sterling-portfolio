import { ArrowDown } from 'lucide-react';
const Hero = () => {
  return <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark" />
      
      {/* Glowing orb effect (pre-baked gradients — no runtime blur) */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full glow-neon" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full glow-blue" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <p className="text-neon mb-2 opacity-0 animate-fade-in">👋 Hi there! I'm Beau Sterling</p>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 opacity-0 animate-fade-in" style={{
          animationDelay: '200ms'
        }}>
            I make <span className="text-neon text-glow-strong">films with AI</span> and build the <span className="text-neon text-glow-strong">tools behind them</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 opacity-0 animate-fade-in" style={{
          animationDelay: '400ms'
        }}>Open to remote roles in creative technology and applied AI. Also taking freelance projects.</p>
          
          <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in" style={{
          animationDelay: '600ms'
        }}>
            <a href="#projects" className="px-6 py-3 bg-neon text-dark font-medium rounded-lg hover:bg-neon/90 transition-colors shadow-lg shadow-neon/20">
              View My Work
            </a>
            <a href="#contact" className="px-6 py-3 border border-neon text-neon hover:bg-neon/10 transition-all rounded-lg shadow-lg shadow-neon/10">
              Get In Touch
            </a>
            <a href="https://drive.google.com/file/d/1lREZ2c54M4alXrFkxKlkAj2MCvDwDZSs/view" target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-neon text-neon hover:bg-neon/10 transition-all rounded-lg shadow-lg shadow-neon/10">
              Resume
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll down indicator */}
      <div className="absolute bottom-8 inset-x-0 flex justify-center animate-bounce">
        <a href="#projects" className="flex flex-col items-center text-gray-400 hover:text-neon">
          <span className="mb-2 text-sm">Scroll</span>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>;
};
export default Hero;
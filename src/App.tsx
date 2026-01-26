import Marquee from './Marquee'

const LOGOS = [
  "path/to/logo1.png",
  "path/to/logo2.png",
  "path/to/logo4.png",
  "path/to/logo5.png",
  "path/to/logo6.png",
  "path/to/logo7.png",
  "path/to/logo8.png",
  "path/to/logo9.png",
];

const App = () => {
  

  return (
    <div className="py-10 bg-gray-50">
      <h2 className="text-center text-xl font-bold mb-8">Our Partners</h2>
      
      {/* mapeamento do carrossel com as imagens levando pauseOnHover como prop */}
      {/* O componente "Marquee" nesse caso funciona como se fosse outro elemento de html, com tags de abertura e fechamento da mesma, inves de ser a tradicional self-closing */}
      <Marquee pauseOnHover={true} className="bg-white py-4">

        {/* "LOGOS" é passado para dentro de Marquee, e dentro do componente em si isso vai ser representado por "children" */}
        {LOGOS.map((logo, idx) => (
          <img 
            key={idx} 
            src={logo} 
            alt={`Logo ${idx}`} 
            className="h-12 w-auto object-contain mx-8" // Add horizontal margin!
          />
        ))}
      </Marquee>
    </div>
  )
}

export default App

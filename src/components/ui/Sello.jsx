// Sello circular giratorio, como el de una etiqueta de abacería
export default function Sello({ className = "", texto = "ABACERÍA · DESAYUNOS · TAPAS · BELLAVISTA · " }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full animate-girar" aria-hidden="true">
        <defs>
          <path id="circulo-sello" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="#3d4220" />
        <circle cx="100" cy="100" r="90" fill="none" stroke="#f4ead8" strokeWidth="1.5" strokeDasharray="3 5" />
        <text fill="#f4ead8" fontFamily="Karla Variable, Karla, sans-serif" fontWeight="700" fontSize="15">
          <textPath href="#circulo-sello" textLength="462" lengthAdjust="spacing">{texto}</textPath>
        </text>
        <circle cx="100" cy="100" r="54" fill="#f4ead8" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-burdeos">
        <span className="font-mano text-[1.05em] leading-none">de</span>
        <span className="titulo text-[1.45em] leading-none">Sevilla</span>
      </div>
    </div>
  );
}

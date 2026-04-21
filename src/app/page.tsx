import Link from "next/link";
import { Cpu, Binary, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[calc(100vh-4rem)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="text-center max-w-3xl mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-primary to-blue-500">
          Arquitetura de Computadores Simplificada
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8">
          Domine a lógica digital com nossas ferramentas interativas. Converta bases instantaneamente e simplifique expressões com Mapas de Karnaugh.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl relative z-10">
        <Link href="/simplifier" className="group">
          <div className="h-full bg-card/50 backdrop-blur-sm border border-border/50 p-8 rounded-3xl hover:border-primary/50 hover:bg-card transition-all duration-300 shadow-lg hover:shadow-primary/20">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-3 flex items-center">
              Simplificador Lógico
              <ArrowRight className="w-5 h-5 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
            </h2>
            <p className="text-muted-foreground">
              Tabela Verdade interativa e Mapa de Karnaugh para otimizar circuitos com até 4 variáveis usando Quine-McCluskey.
            </p>
          </div>
        </Link>

        <Link href="/converter" className="group">
          <div className="h-full bg-card/50 backdrop-blur-sm border border-border/50 p-8 rounded-3xl hover:border-blue-500/50 hover:bg-card transition-all duration-300 shadow-lg hover:shadow-blue-500/20">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Binary className="w-7 h-7 text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold mb-3 flex items-center">
              Conversor de Bases
              <ArrowRight className="w-5 h-5 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500" />
            </h2>
            <p className="text-muted-foreground">
              Converta valores entre Decimal, Binário, Octal e Hexadecimal em tempo real, sem cliques extras.
            </p>
          </div>
        </Link>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Feito por <a target="_blank" className="text-primary" href="https://www.linkedin.com/in/albertopaim/">Alberto Paim</a></p>
    </div>
  );
}

import { BaseConverter } from "@/components/features/BaseConverter";

export default function ConverterPage() {
  return (
    <div className="container mx-auto p-4 py-12 md:py-24 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">
          Conversor de Bases
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Converta instantaneamente valores entre as bases Decimal, Binário, Octal e Hexadecimal.
        </p>
      </div>
      
      <BaseConverter />
    </div>
  );
}

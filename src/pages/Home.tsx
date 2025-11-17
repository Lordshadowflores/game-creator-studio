import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Cpu, Users, User, BookOpen } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-tech-darker via-background to-tech-dark relative overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-scan-line" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 mt-8">
          <div className="inline-block mb-6">
            <Cpu className="w-20 h-20 text-primary animate-pulse-glow" />
          </div>
          <h1 className="text-6xl font-bold mb-4 neon-text tracking-wider">
            COMPUTADORA METÓDICA
          </h1>
          <div className="w-64 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sistema de Entrenamiento en Métodos Numéricos v2.0
          </p>
        </div>

        {/* Story Card */}
        <Card className="max-w-4xl mx-auto mb-12 bg-card/80 backdrop-blur-sm cyber-border p-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-primary mb-4 flex items-center gap-3">
              <span className="text-accent">&gt;&gt;</span> HISTORIAL DE MISIÓN
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p className="border-l-2 border-primary pl-4">
                <span className="text-accent font-bold">OBJETIVO:</span> Acumular $100,000 USD para adquirir vehículo objetivo.
              </p>
              <p className="border-l-2 border-secondary pl-4">
                <span className="text-secondary font-bold">SITUACIÓN:</span> Los clientes traen computadoras dañadas que necesitan ser 
                desarmadas. Cada computadora contiene módulos protegidos con problemas de métodos numéricos.
              </p>
              <p className="border-l-2 border-accent pl-4">
                <span className="text-accent font-bold">MISIÓN:</span> Resolver los problemas para desarmar cada computadora. 
                Trabaja solo o con un técnico que posee el manual de procedimientos.
              </p>
              <p className="border-l-2 border-destructive pl-4">
                <span className="text-destructive font-bold">ADVERTENCIA:</span> El tiempo es limitado. La presión es real. 
                Cada error cuenta.
              </p>
            </div>
          </div>
        </Card>

        {/* Mode Selection */}
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary">
            SELECCIONAR MODO DE OPERACIÓN
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Cooperative Mode */}
            <Card className="bg-card/80 backdrop-blur-sm cyber-border p-8 hover:bg-card/90 transition-all cursor-pointer group"
                  onClick={() => navigate("/mode-select?mode=cooperative")}>
              <div className="text-center space-y-4">
                <Users className="w-16 h-16 text-secondary mx-auto group-hover:animate-pulse-glow" />
                <h3 className="text-2xl font-bold text-secondary">MODO COOPERATIVO</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> 2 Jugadores
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Reparador + Técnico
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Comunicación requerida
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Manual externo necesario
                  </p>
                </div>
                <Button variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                  INICIAR COOPERATIVO
                </Button>
              </div>
            </Card>

            {/* Individual Mode */}
            <Card className="bg-card/80 backdrop-blur-sm cyber-border p-8 hover:bg-card/90 transition-all cursor-pointer group"
                  onClick={() => navigate("/mode-select?mode=individual")}>
              <div className="text-center space-y-4">
                <User className="w-16 h-16 text-accent mx-auto group-hover:animate-pulse-glow" />
                <h3 className="text-2xl font-bold text-accent">MODO INDIVIDUAL</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> 1 Jugador
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Acceso completo al manual
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Problemas aleatorios
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-accent">&gt;</span> Detección anti-copia
                  </p>
                </div>
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  INICIAR INDIVIDUAL
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Manual Access */}
        <div className="max-w-3xl mx-auto mt-12">
          <Card className="bg-card/60 backdrop-blur-sm border-accent/50 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <BookOpen className="w-8 h-8 text-accent" />
                <div>
                  <h3 className="text-lg font-bold text-accent">MANUAL TÉCNICO</h3>
                  <p className="text-sm text-muted-foreground">Descarga el manual de procedimientos</p>
                </div>
              </div>
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                DESCARGAR MANUAL
              </Button>
            </div>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground text-sm">
          <p>Sistema desarrollado para entrenamiento en Métodos Numéricos</p>
          <p className="text-primary mt-2">[ PRESIONA CUALQUIER MODO PARA CONTINUAR ]</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, DollarSign, Clock, Package } from "lucide-react";

const ModeSelect = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "individual";

  const levels = [
    {
      id: "easy",
      name: "FÁCIL",
      modules: 8,
      time: "4 horas",
      timeMinutes: 240,
      reward: "$2,500",
      color: "text-accent",
      borderColor: "border-accent",
      description: "8 módulos | Tiempo límite: 4 horas | Nivel principiante"
    },
    {
      id: "medium",
      name: "MEDIO",
      modules: 10,
      time: "5 horas",
      timeMinutes: 300,
      reward: "$5,000",
      color: "text-secondary",
      borderColor: "border-secondary",
      description: "10 módulos | Tiempo límite: 5 horas | Nivel intermedio"
    },
    {
      id: "hard",
      name: "DIFÍCIL",
      modules: 12,
      time: "6 horas",
      timeMinutes: 360,
      reward: "$10,000",
      color: "text-destructive",
      borderColor: "border-destructive",
      description: "12 módulos | Tiempo límite: 6 horas | Nivel experto"
    }
  ];

  const handleLevelSelect = (levelId: string, modules: number, timeMinutes: number, reward: string) => {
    navigate(`/game?mode=${mode}&level=${levelId}&modules=${modules}&time=${timeMinutes}&reward=${reward}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-tech-darker via-background to-tech-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            VOLVER
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl font-bold neon-text">
              MODO: {mode.toUpperCase()}
            </h1>
            <p className="text-muted-foreground">Selecciona el nivel de dificultad</p>
          </div>
        </div>

        {/* Progress to goal */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm cyber-border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <DollarSign className="w-10 h-10 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">OBJETIVO DE MISIÓN</p>
                <p className="text-3xl font-bold text-accent">$100,000</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">FONDOS ACTUALES</p>
              <p className="text-3xl font-bold text-primary">$0</p>
            </div>
          </div>
        </Card>

        {/* Level Selection */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary">
            SELECCIONAR NIVEL DE DIFICULTAD
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((level) => (
              <Card 
                key={level.id}
                className="bg-card/80 backdrop-blur-sm border-2 hover:bg-card/90 transition-all cursor-pointer group relative overflow-hidden"
                style={{ borderColor: `hsl(var(--${level.borderColor.replace('border-', '')}))` }}
                onClick={() => handleLevelSelect(level.id, level.modules, level.timeMinutes, level.reward)}
              >
                <div className="p-8 space-y-6">
                  <div className="text-center">
                    <h3 className={`text-3xl font-bold ${level.color} mb-2`}>
                      {level.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {level.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-background/50 rounded">
                      <div className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-primary" />
                        <span className="text-sm">Módulos</span>
                      </div>
                      <span className="font-bold">{level.modules}</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background/50 rounded">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-secondary" />
                        <span className="text-sm">Tiempo límite</span>
                      </div>
                      <span className="font-bold">{level.time}</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background/50 rounded">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-accent" />
                        <span className="text-sm">Recompensa</span>
                      </div>
                      <span className={`font-bold text-xl ${level.color}`}>{level.reward}</span>
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className={`w-full ${level.borderColor} ${level.color} hover:opacity-80`}
                  >
                    SELECCIONAR {level.name}
                  </Button>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </Card>
            ))}
          </div>
        </div>

        {/* Info footer */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="bg-card/60 backdrop-blur-sm border-primary/30 p-6">
            <h3 className="text-lg font-bold text-primary mb-4">INFORMACIÓN DEL SISTEMA</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <p className="flex items-center gap-2 mb-2">
                  <span className="text-accent">&gt;</span> Los problemas se generan aleatoriamente
                </p>
                <p className="flex items-center gap-2 mb-2">
                  <span className="text-accent">&gt;</span> Cada módulo debe resolverse en secuencia
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent">&gt;</span> El tiempo comienza al iniciar la misión
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2 mb-2">
                  <span className="text-accent">&gt;</span> Sistema anti-copia activado
                </p>
                <p className="flex items-center gap-2 mb-2">
                  <span className="text-accent">&gt;</span> Penalización por tiempo excedido
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent">&gt;</span> Manual técnico disponible en todo momento
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ModeSelect;

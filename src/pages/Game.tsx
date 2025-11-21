import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Clock, DollarSign, Cpu, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { generateProblem, problemTypes, type Problem } from "@/lib/numericalMethods";

interface Module {
  id: number;
  type: string;
  status: "pending" | "active" | "solved" | "failed";
  problem: Problem | null;
}

const Game = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const mode = searchParams.get("mode") || "individual";
  const level = searchParams.get("level") || "easy";
  const totalModules = parseInt(searchParams.get("modules") || "8");
  const totalTime = parseInt(searchParams.get("time") || "240");
  const reward = searchParams.get("reward") || "$2,500";

  const [timeRemaining, setTimeRemaining] = useState(totalTime * 60); // Convert to seconds
  const [currentMoney, setCurrentMoney] = useState(0);
  const [modules, setModules] = useState<Module[]>([]);
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");

  // Generate initial modules - all unlocked
  useEffect(() => {
    const generatedModules: Module[] = Array.from({ length: totalModules }, (_, i) => {
      const randomType = problemTypes[Math.floor(Math.random() * problemTypes.length)];
      return {
        id: i + 1,
        type: randomType,
        status: "pending",
        problem: generateProblem(randomType) // Generate problem for all modules
      };
    });

    setModules(generatedModules);
    setCurrentModuleIndex(0); // Start with first module selected
  }, [totalModules]);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleTimeOut = () => {
    toast.error("¡Tiempo agotado! Misión fallida.");
    setTimeout(() => navigate("/"), 3000);
  };

  const handleSolveModule = () => {
    const currentModule = modules[currentModuleIndex];
    if (!currentModule.problem) return;

    const userValue = parseFloat(userAnswer);
    const correctAnswer = currentModule.problem.answer;
    const tolerance = 0.01; // 1% tolerance

    if (isNaN(userValue)) {
      toast.error("Por favor ingresa un número válido");
      return;
    }

    const isCorrect = Math.abs(userValue - correctAnswer) <= Math.abs(correctAnswer * tolerance);

    if (!isCorrect) {
      toast.error(`Respuesta incorrecta. La respuesta correcta era: ${correctAnswer}`);
      const updatedModules = [...modules];
      updatedModules[currentModuleIndex].status = "failed";
      setModules(updatedModules);
      setTimeout(() => navigate("/"), 3000);
      return;
    }

    const updatedModules = [...modules];
    updatedModules[currentModuleIndex].status = "solved";
    setModules(updatedModules);
    setUserAnswer("");
    toast.success(`¡Módulo ${currentModuleIndex + 1} completado correctamente!`);
    
    // Check if all modules are completed
    const solvedCount = updatedModules.filter(m => m.status === "solved").length;
    if (solvedCount === totalModules) {
      toast.success("¡Computadora desarmada exitosamente!");
      const rewardAmount = parseInt(reward.replace(/[$,]/g, ""));
      setCurrentMoney(currentMoney + rewardAmount);
      setTimeout(() => navigate("/"), 3000);
    }
  };

  const handleSelectModule = (index: number) => {
    if (modules[index].status !== "failed") {
      setCurrentModuleIndex(index);
      setUserAnswer("");
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const solvedModules = modules.filter(m => m.status === "solved").length;
  const progress = (solvedModules / totalModules) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-tech-darker via-background to-tech-dark relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 py-6 relative z-10">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ABORTAR MISIÓN
          </Button>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-lg cyber-border">
              <Clock className="w-5 h-5 text-secondary" />
              <span className="font-mono text-xl font-bold text-secondary">
                {formatTime(timeRemaining)}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-lg cyber-border">
              <DollarSign className="w-5 h-5 text-accent" />
              <span className="font-mono text-xl font-bold text-accent">
                {currentMoney.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6 bg-card/80 backdrop-blur-sm cyber-border p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">PROGRESO DE DESARMADO</span>
            <span className="text-sm font-bold text-primary">
              {solvedModules} / {totalModules} MÓDULOS COMPLETADOS
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Modules List */}
          <div className="lg:col-span-1">
            <Card className="bg-card/80 backdrop-blur-sm cyber-border p-4">
              <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5" />
                MÓDULOS DEL SISTEMA
              </h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {modules.map((module, index) => (
                  <div
                    key={module.id}
                    onClick={() => handleSelectModule(index)}
                    className={`p-3 rounded border-2 transition-all cursor-pointer hover:border-primary/50 ${
                      index === currentModuleIndex
                        ? "border-primary bg-primary/10"
                        : module.status === "solved"
                        ? "border-accent bg-accent/10"
                        : module.status === "failed"
                        ? "border-destructive bg-destructive/10 cursor-not-allowed"
                        : "border-border bg-background/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {module.status === "solved" && <CheckCircle2 className="w-4 h-4 text-accent" />}
                        {module.status === "failed" && <XCircle className="w-4 h-4 text-destructive" />}
                        {index === currentModuleIndex && module.status !== "solved" && module.status !== "failed" && (
                          <AlertCircle className="w-4 h-4 text-primary animate-pulse" />
                        )}
                        <span className="text-sm font-mono">MÓDULO {module.id}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{module.type}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Work Area */}
          <div className="lg:col-span-2">
            <Card className="bg-card/80 backdrop-blur-sm cyber-border p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary mb-2">
                  MÓDULO {currentModuleIndex + 1}: {modules[currentModuleIndex]?.type}
                </h2>
                <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent w-1/2" />
              </div>

              {/* Problem Display Area */}
              <div className="bg-background/50 border-2 border-primary/30 rounded-lg p-8 mb-6 min-h-[400px]">
                {modules[currentModuleIndex]?.problem ? (
                  <div className="font-mono text-sm space-y-4">
                    <p className="text-accent">&gt; MÓDULO {currentModuleIndex + 1} ACTIVO</p>
                    <p className="text-primary">&gt; TIPO: {modules[currentModuleIndex].type}</p>
                    <p className="text-muted-foreground">&gt; ESTADO: ESPERANDO RESOLUCIÓN</p>
                    
                    <div className="mt-6 p-6 border-2 border-primary/30 rounded bg-background/30">
                      <h3 className="text-accent font-bold mb-3">&gt; PROBLEMA:</h3>
                      {modules[currentModuleIndex].problem.description.map((line, i) => (
                        <p key={i} className="text-foreground mb-2">{line}</p>
                      ))}

                      <h3 className="text-accent font-bold mt-6 mb-3">&gt; DATOS:</h3>
                      {modules[currentModuleIndex].problem.data.map((line, i) => (
                        <p key={i} className="text-foreground/90 mb-1">{line}</p>
                      ))}

                      <h3 className="text-accent font-bold mt-6 mb-3">&gt; FÓRMULA:</h3>
                      <p className="text-secondary font-semibold">{modules[currentModuleIndex].problem.formula}</p>
                    </div>

                    <div className="mt-6 space-y-2">
                      <p className="text-accent">&gt; MODO: {mode.toUpperCase()}</p>
                      <p className="text-secondary">&gt; NIVEL: {level.toUpperCase()}</p>
                      {mode === "cooperative" && (
                        <p className="text-primary">&gt; El Técnico debe consultar el manual para las fórmulas y procedimientos</p>
                      )}
                    </div>

                    <div className="mt-6 p-4 border border-accent/30 rounded bg-background/20">
                      <label className="text-accent font-bold block mb-2">&gt; INGRESA TU RESPUESTA:</label>
                      <Input
                        type="number"
                        step="0.000000001"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Resultado numérico..."
                        className="font-mono bg-background/50 border-primary/50 text-foreground"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleSolveModule();
                          }
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">Cargando problema...</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={handleSolveModule}
                  disabled={!userAnswer}
                  className="flex-1 bg-accent hover:bg-accent/80 text-accent-foreground disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  VERIFICAR RESPUESTA
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  CONSULTAR MANUAL
                </Button>
              </div>

              {/* Hint */}
              <div className="mt-6 p-4 bg-background/30 border border-primary/20 rounded text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-primary" />
                  Resuelve el problema usando los datos y la fórmula proporcionados. La respuesta debe tener máximo 9 decimales.
                  Tolerancia de error: ±1%
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;

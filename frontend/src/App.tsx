import './App.css';
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <TooltipProvider>
      <div className="flex min-h-screen items-center justify-center">
        <Button>Welcome to OpsPilot</Button>
      </div>
    </TooltipProvider>
  );
}

export default App;


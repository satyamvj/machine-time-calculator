import React, { useState } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input"; import { motion } from "framer-motion";

export default function MachineTimeCalculator() { const [start, setStart] = useState(""); const [target, setTarget] = useState(""); const [increase, setIncrease] = useState(""); const [timePerStep, setTimePerStep] = useState(""); const [result, setResult] = useState(null);

const calculateTime = () => { const S = parseFloat(start); const T = parseFloat(target); const I = parseFloat(increase); const A = parseFloat(timePerStep);

if (isNaN(S) || isNaN(T) || isNaN(I) || isNaN(A) || I === 0) {
  alert("Please enter valid numbers");
  return;
}

const totalSeconds = ((T - S) / I) * A;

const hours = Math.floor(totalSeconds / 3600);
const minutes = Math.floor((totalSeconds % 3600) / 60);
const seconds = Math.floor(totalSeconds % 60);

setResult({ totalSeconds, hours, minutes, seconds });

};

return ( <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100"> <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md" > <Card className="rounded-2xl shadow-xl"> <CardContent className="p-6 space-y-4"> <h1 className="text-xl font-bold text-center">Machine Time Calculator</h1>

<Input
          placeholder="Start Value"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />

        <Input
          placeholder="Target Value"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />

        <Input
          placeholder="Increase Per Step"
          value={increase}
          onChange={(e) => setIncrease(e.target.value)}
        />

        <Input
          placeholder="Time Per Step (seconds)"
          value={timePerStep}
          onChange={(e) => setTimePerStep(e.target.value)}
        />

        <Button onClick={calculateTime} className="w-full rounded-2xl">
          Calculate
        </Button>

        {result && (
          <div className="mt-4 text-center space-y-2">
            <p className="text-base font-medium">
              Total Seconds: {result.totalSeconds.toFixed(2)}
            </p>
            <p className="text-sm">
              {result.hours} Hours {result.minutes} Minutes {result.seconds} Seconds
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  </motion.div>
</div>

); }

import React, { useState, useEffect } from 'react';
import { 
  Info, 
  Droplets, 
  Zap, 
  Settings2, 
  BatteryCharging,
  ArrowRight
} from 'lucide-react';

const App = () => {
  // State for the interactive water analogy
  const [voltage, setVoltage] = useState(5); // Default 5V for Arduino/Servos
  const [resistance, setResistance] = useState(1); // Default 1 Ohm
  const [current, setCurrent] = useState(5); // Calculated current
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [activeTab, setActiveTab] = useState('analogy'); // 'analogy' or 'robotArm'

  // Calculate current (I = V/R) and update animation speed whenever V or R changes
  useEffect(() => {
    const calculatedCurrent = voltage / resistance;
    setCurrent(calculatedCurrent);
    
    // Adjust animation speed based on current. 
    // Higher current = faster flow (lower duration value)
    const speed = Math.max(0.1, 5 / calculatedCurrent);
    setAnimationSpeed(speed);
  }, [voltage, resistance]);

  const CustomSlider = ({ label, min, max, step, value, onChange, unit, icon: Icon, colorClass, description }) => (
    <div className={`p-4 rounded-xl border ${colorClass} mb-4 bg-white/50 backdrop-blur-sm shadow-sm`}>
      <div className="flex justify-between items-center mb-2">
        <label className="font-bold flex items-center gap-2 text-gray-800 text-lg">
          <Icon size={20} />
          {label}
        </label>
        <span className="font-mono text-xl font-bold bg-white px-3 py-1 rounded-md shadow-inner">
          {value} {unit}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1 font-mono">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );

  const WaterTankAnimation = () => {
    // Tank water level visually correlates to voltage (pressure)
    const tankHeight = 40 + (voltage / 12) * 60; // Base 40% + up to 60% based on voltage (max 12)
    // Pipe width visually correlates to inverse resistance
    const maxResistance = 5;
    const minPipeWidth = 10;
    const maxPipeWidth = 60;
    const pipeWidth = minPipeWidth + ((maxResistance - resistance) / maxResistance) * (maxPipeWidth - minPipeWidth);
    
    // Generate water drops for animation
    const drops = Array.from({ length: 15 }).map((_, i) => (
      <div 
        key={i}
        className="absolute bg-blue-400 rounded-full opacity-70"
        style={{
          width: `${Math.max(4, pipeWidth / 3)}px`,
          height: `${Math.max(4, pipeWidth / 3)}px`,
          left: `${Math.random() * (pipeWidth - 10) + 5}px`,
          top: `-${Math.random() * 20}px`,
          animation: `flowDown ${animationSpeed}s linear infinite`,
          animationDelay: `${Math.random() * animationSpeed}s`
        }}
      />
    ));

    return (
      <div className="relative h-80 bg-blue-50 rounded-2xl p-6 flex flex-col items-center justify-end overflow-hidden border border-blue-100 shadow-inner">
        {/* CSS for water flow animation */}
        <style>{`
          @keyframes flowDown {
            0% { transform: translateY(-20px); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(200px); opacity: 0; }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
        `}</style>

        {/* Labels overlay */}
        <div className="absolute top-4 left-4 bg-white/80 p-2 rounded text-sm font-bold shadow text-blue-800 z-10 flex items-center gap-1">
          <Settings2 size={16}/> Pressure (Voltage): {voltage}V
        </div>
        <div className="absolute bottom-10 left-4 bg-white/80 p-2 rounded text-sm font-bold shadow text-red-800 z-10 flex items-center gap-1">
          <Droplets size={16}/> Flow (Current): {current.toFixed(1)}A
        </div>

        {/* The Water Tank (Voltage) */}
        <div className="relative w-48 h-48 bg-white border-4 border-gray-300 rounded-t-lg shadow-md overflow-hidden flex flex-col justify-end">
          <div 
            className="w-full bg-blue-400 transition-all duration-500 ease-in-out"
            style={{ height: `${tankHeight}%` }}
          >
            {/* Water surface details */}
            <div className="w-full h-2 bg-blue-300 opacity-50"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <span className="text-2xl font-black text-white/50 drop-shadow-md">TANK</span>
          </div>
        </div>

        {/* The Pipe (Resistance/Flow) */}
        <div className="relative h-32 flex justify-center bg-gray-100 w-48 border-x-4 border-b-4 border-gray-300">
           {/* The actual pipe width dictated by resistance */}
          <div 
            className="bg-blue-300/30 border-x-4 border-gray-500 relative transition-all duration-500 overflow-hidden"
            style={{ width: `${pipeWidth}px` }}
          >
             {/* Animated water flow */}
             {drops}
          </div>
          <div className="absolute top-1/2 -right-24 bg-white/80 p-1 rounded text-xs font-bold shadow text-orange-800 flex items-center gap-1 z-10">
            Resistance: {resistance}Ω
          </div>
        </div>
      </div>
    );
  };

  const RobotArmSection = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Zap /> Powering Your Robot Arm
        </h2>
        <p className="text-blue-100 text-lg">
          Why do 7 servos need 5 Volts and 5-10 Amps? Let's use the water analogy!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Voltage Explanation */}
        <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-500 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Settings2 className="text-blue-500" />
            The 5 Volts (The Pressure)
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Think of your servos as specific water wheels. They are designed to spin perfectly when water hits them with a specific pressure.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-900 border border-blue-100">
            <strong>If the pressure (Voltage) is too low (e.g., 3V):</strong> The water wheel won't spin, or it will be very weak. The robot arm can't lift anything.<br/><br/>
            <strong>If the pressure is too high (e.g., 12V):</strong> The water hits the wheel too hard and breaks it! (This will fry your servo motor).<br/><br/>
            <strong>That's why you need exactly 5V or 6V</strong>—it's the exact water pressure the servo "water wheel" was built to handle safely.
          </div>
        </div>

        {/* Amperage Explanation */}
        <div className="bg-white p-6 rounded-2xl border-l-4 border-red-500 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Droplets className="text-red-500" />
            The 5-10 Amps (The Flow Volume)
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            One small servo moving a load might need 1 Amp of current to do the work. Think of this as needing 1 gallon of water per minute flowing over its wheel.
          </p>
          <div className="bg-red-50 p-4 rounded-lg text-sm text-red-900 border border-red-100">
            If you have <strong>7 servos</strong> all moving at the same time, they all need their own stream of water.<br/><br/>
            1 servo = 1 Amp (1 gallon/min)<br/>
            7 servos = ~7 Amps (7 gallons/min)<br/><br/>
            Your power supply needs a "pump" big enough to supply a total flow of 7 Amps while maintaining that 5V pressure. If your supply only provides 2 Amps, the pressure will drop when all servos move, and the arm will fail or stutter (called a "brownout").
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 shadow-sm">
        <h3 className="text-lg font-bold text-indigo-900 mb-2 flex items-center gap-2">
          <BatteryCharging className="text-indigo-600"/>
          The Arduino Connection
        </h3>
        <p className="text-gray-700">
          The Arduino itself is like the smart valve controller. It uses very tiny trickles of water (signal wires) to tell the big valves (inside the servos) exactly how far to open. 
          <br/><br/>
          <strong>Crucial Rule:</strong> The Arduino's built-in 5V pin can only supply a tiny flow of water (about 0.5 Amps). It is NOT a big enough pump to run 7 servos. You <em>must</em> use a separate, beefy power supply (like a 5V 10A wall adapter) connected directly to the servos to provide the heavy water flow, while the Arduino just sends the control signals!
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight mb-3">
            Ohm's Law Explorer
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Understanding electricity through the flow of water. 
            Perfect for planning your Arduino robot arm power needs!
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab('analogy')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'analogy' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Settings2 size={18} />
            Interactive Analogy
          </button>
          <button
            onClick={() => setActiveTab('robotArm')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'robotArm' 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Zap size={18} />
            Robot Arm Guide
          </button>
        </div>

        {/* Main Content Area */}
        <main className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8 overflow-hidden">
          
          {activeTab === 'analogy' ? (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                
                {/* Left Column: Controls */}
                <div className="space-y-2">
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
                    <h3 className="font-bold text-blue-900 flex items-center gap-2 mb-2">
                      <Info size={18} /> How it works
                    </h3>
                    <p className="text-sm text-blue-800">
                      Adjust the sliders below to see how Voltage (Pressure) and Resistance (Pipe Width) affect the Current (Water Flow). 
                      <br/><br/>
                      <strong>Formula:</strong> Current = Voltage ÷ Resistance
                    </p>
                  </div>

                  <CustomSlider
                    label="Voltage (Pressure)"
                    min={1}
                    max={12}
                    step={1}
                    value={voltage}
                    onChange={setVoltage}
                    unit="V"
                    icon={Settings2}
                    colorClass="border-blue-200 bg-blue-50/50"
                    description="How hard the water is being pushed from the tank."
                  />
                  
                  <CustomSlider
                    label="Resistance (Pipe Width)"
                    min={1}
                    max={5}
                    step={0.5}
                    value={resistance}
                    onChange={setResistance}
                    unit="Ω"
                    icon={Settings2}
                    colorClass="border-orange-200 bg-orange-50/50"
                    description="A wider pipe (lower resistance) lets more water through easily."
                  />

                  <div className="mt-6 p-6 bg-slate-900 rounded-xl text-white shadow-inner flex flex-col items-center">
                    <span className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Resulting Current (Flow)</span>
                    <div className="text-5xl font-black font-mono text-emerald-400 flex items-baseline gap-2">
                      {current.toFixed(1)} <span className="text-2xl text-emerald-500">Amps</span>
                    </div>
                    <p className="text-slate-400 text-center text-sm mt-3">
                      This is the volume of water flowing out of the pipe every second.
                    </p>
                  </div>
                </div>

                {/* Right Column: Animation */}
                <div className="flex justify-center items-center h-full">
                  <div className="w-full max-w-md">
                    <WaterTankAnimation />
                  </div>
                </div>

              </div>
              
              <div className="flex justify-center pt-4">
                 <button 
                  onClick={() => setActiveTab('robotArm')}
                  className="flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
                 >
                   See how this applies to your Robot Arm <ArrowRight size={20} />
                 </button>
              </div>

            </div>
          ) : (
            <RobotArmSection />
          )}

        </main>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default App;
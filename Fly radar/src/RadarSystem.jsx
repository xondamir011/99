import { useEffect, useRef, useState } from 'react';

export default function RadarSystem() {
  const canvasRef = useRef(null);
  const [targets, setTargets] = useState([]);
  const [radarAngle, setRadarAngle] = useState(0);
  const [detectedTargets, setDetectedTargets] = useState([]);
  const [radarActive, setRadarActive] = useState(true);
  const [radarSpeed, setRadarSpeed] = useState(2);
  const [range, setRange] = useState(100);

  // Generate random targets (aircraft, ships, etc.)
  useEffect(() => {
    const generateTargets = () => {
      const newTargets = [];
      for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 20 + Math.random() * 70;
        newTargets.push({
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          type: Math.random() > 0.5 ? 'aircraft' : 'ship',
          speed: 0.1 + Math.random() * 0.3,
          heading: Math.random() * Math.PI * 2,
          detected: false,
          fadeOut: 0
        });
      }
      setTargets(newTargets);
    };

    generateTargets();
  }, []);

  // Move targets
  useEffect(() => {
    const interval = setInterval(() => {
      setTargets(prevTargets =>
        prevTargets.map(target => ({
          ...target,
          x: target.x + Math.cos(target.heading) * target.speed,
          y: target.y + Math.sin(target.heading) * target.speed,
          heading: target.heading + (Math.random() - 0.5) * 0.1,
          fadeOut: target.fadeOut > 0 ? target.fadeOut - 0.02 : 0
        })).filter(target => {
          const dist = Math.sqrt(target.x * target.x + target.y * target.y);
          return dist < 100; // Remove if too far
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Radar rotation
  useEffect(() => {
    if (!radarActive) return;

    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + radarSpeed) % 360);
    }, 50);

    return () => clearInterval(interval);
  }, [radarActive, radarSpeed]);

  // Detect targets
  useEffect(() => {
    const detected = [];
    const radarRad = (radarAngle * Math.PI) / 180;
    const sweepAngle = 15 * Math.PI / 180; // 15 degree sweep

    targets.forEach(target => {
      const targetAngle = Math.atan2(target.y, target.x);
      let angleDiff = targetAngle - radarRad;
      
      // Normalize angle difference
      while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
      while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

      if (Math.abs(angleDiff) < sweepAngle) {
        detected.push({
          ...target,
          distance: Math.sqrt(target.x * target.x + target.y * target.y),
          bearing: (targetAngle * 180 / Math.PI + 360) % 360
        });

        // Update fadeOut for trail effect
        target.fadeOut = 1;
      }
    });

    setDetectedTargets(detected);
  }, [radarAngle, targets]);

  // Draw radar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radarRadius = Math.min(centerX, centerY) - 40;

    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw radar circles
    ctx.strokeStyle = '#0f4';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radarRadius * (i / 4), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw crosshair
    ctx.strokeStyle = '#0f4';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(centerX - radarRadius, centerY);
    ctx.lineTo(centerX + radarRadius, centerY);
    ctx.moveTo(centerX, centerY - radarRadius);
    ctx.lineTo(centerX, centerY + radarRadius);
    ctx.stroke();

    // Draw angle markers
    ctx.fillStyle = '#0f4';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    angles.forEach(angle => {
      const rad = (angle * Math.PI) / 180;
      const x = centerX + Math.cos(rad - Math.PI / 2) * (radarRadius + 20);
      const y = centerY + Math.sin(rad - Math.PI / 2) * (radarRadius + 20);
      ctx.fillText(`${angle}°`, x, y);
    });

    // Draw range circles with labels
    ctx.fillStyle = '#0f4';
    ctx.font = '10px monospace';
    for (let i = 1; i <= 4; i++) {
      const r = radarRadius * (i / 4);
      const km = (range * i / 4).toFixed(0);
      ctx.fillText(`${km}km`, centerX + 5, centerY - r - 5);
    }

    // Draw targets with trail effect
    targets.forEach(target => {
      const x = centerX + (target.x / 100) * radarRadius;
      const y = centerY + (target.y / 100) * radarRadius;

      if (target.fadeOut > 0) {
        ctx.fillStyle = `rgba(0, 255, 68, ${target.fadeOut})`;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();

        // Target info
        if (target.fadeOut > 0.5) {
          ctx.fillStyle = `rgba(0, 255, 68, ${target.fadeOut})`;
          ctx.font = '10px monospace';
          ctx.fillText(target.type === 'aircraft' ? '✈' : '⛵', x + 8, y);
        }
      }
    });

    // Draw radar sweep (rotating line)
    if (radarActive) {
      const radarRad = (radarAngle * Math.PI) / 180;
      
      // Create gradient for sweep effect
      const gradient = ctx.createLinearGradient(
        centerX,
        centerY,
        centerX + Math.cos(radarRad - Math.PI / 2) * radarRadius,
        centerY + Math.sin(radarRad - Math.PI / 2) * radarRadius
      );
      gradient.addColorStop(0, 'rgba(0, 255, 68, 0.8)');
      gradient.addColorStop(0.5, 'rgba(0, 255, 68, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 255, 68, 0)');

      // Draw sweep arc
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radarRadius, radarRad - Math.PI / 2 - 0.5, radarRad - Math.PI / 2);
      ctx.closePath();
      ctx.fill();

      // Draw sweep line
      ctx.strokeStyle = '#0f4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(radarRad - Math.PI / 2) * radarRadius,
        centerY + Math.sin(radarRad - Math.PI / 2) * radarRadius
      );
      ctx.stroke();
    }

    // Draw center dot
    ctx.fillStyle = '#0f4';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
    ctx.fill();

  }, [radarAngle, targets, radarActive, range]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .radar-blink {
          animation: blink 1s infinite;
        }

        .pulse {
          animation: pulse 2s infinite;
        }
      `}</style>

      <div className="min-h-screen bg-black text-green-400 flex flex-col" style={{ fontFamily: 'Orbitron, monospace' }}>
        
        {/* Header */}
        <header className="bg-gray-900 border-b-2 border-green-500 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-2 border-green-500 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-green-500 rounded-full radar-blink"></div>
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-wider">RADAR SYSTEM</h1>
                <p className="text-xs text-green-600">Military Grade Surveillance</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-xs text-green-600">STATUS</div>
                <div className="text-lg font-bold">{radarActive ? 'ACTIVE' : 'STANDBY'}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-green-600">TARGETS</div>
                <div className="text-lg font-bold">{detectedTargets.length}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-green-600">SWEEP</div>
                <div className="text-lg font-bold">{radarAngle.toFixed(0)}°</div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex gap-4 p-6">
          
          {/* Radar Display */}
          <div className="flex-1 flex items-center justify-center">
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={700}
                height={700}
                className="border-4 border-green-500 rounded-lg shadow-2xl"
                style={{
                  boxShadow: '0 0 50px rgba(0, 255, 68, 0.5), inset 0 0 50px rgba(0, 255, 68, 0.1)'
                }}
              />

              {/* Radar Info Overlay */}
              <div className="absolute top-4 left-4 bg-black bg-opacity-80 border border-green-500 rounded p-3 space-y-1 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-green-600">RANGE:</span>
                  <span className="font-bold">{range} KM</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-green-600">MODE:</span>
                  <span className="font-bold">SCAN</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-green-600">FREQ:</span>
                  <span className="font-bold">9.3 GHz</span>
                </div>
              </div>
            </div>
          </div>

          {/* Control Panel */}
          <div className="w-80 space-y-4">
            
            {/* Controls */}
            <div className="bg-gray-900 border-2 border-green-500 rounded-lg p-4">
              <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-2">CONTROLS</h3>
              
              <div className="space-y-4">
                <div>
                  <button
                    onClick={() => setRadarActive(!radarActive)}
                    className={`w-full py-3 rounded font-bold transition-all ${
                      radarActive
                        ? 'bg-green-500 text-black hover:bg-green-400'
                        : 'bg-gray-800 text-green-500 border-2 border-green-500 hover:bg-gray-700'
                    }`}
                  >
                    {radarActive ? '⏸ PAUSE SCAN' : '▶ START SCAN'}
                  </button>
                </div>

                <div>
                  <label className="text-xs text-green-600 block mb-2">SCAN SPEED</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={radarSpeed}
                    onChange={(e) => setRadarSpeed(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-right text-xs mt-1">{radarSpeed}x</div>
                </div>

                <div>
                  <label className="text-xs text-green-600 block mb-2">RANGE (KM)</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    step="10"
                    value={range}
                    onChange={(e) => setRange(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-right text-xs mt-1">{range} KM</div>
                </div>
              </div>
            </div>

            {/* Detected Targets */}
            <div className="bg-gray-900 border-2 border-green-500 rounded-lg p-4 flex-1 overflow-hidden flex flex-col">
              <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-2">DETECTED TARGETS</h3>
              
              <div className="flex-1 overflow-y-auto space-y-2">
                {detectedTargets.length === 0 ? (
                  <div className="text-center text-green-600 py-8">
                    NO TARGETS DETECTED
                  </div>
                ) : (
                  detectedTargets.map((target, i) => (
                    <div
                      key={target.id}
                      className="bg-black border border-green-500 rounded p-3 hover:bg-gray-800 transition-colors pulse"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm">
                          {target.type === 'aircraft' ? '✈ AIRCRAFT' : '⛵ VESSEL'}
                        </span>
                        <span className="text-xs bg-green-500 text-black px-2 py-1 rounded">
                          ID-{target.id.toString().padStart(3, '0')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-green-600">DIST:</span>
                          <span className="ml-1 font-bold">{target.distance.toFixed(1)} km</span>
                        </div>
                        <div>
                          <span className="text-green-600">BRG:</span>
                          <span className="ml-1 font-bold">{target.bearing.toFixed(0)}°</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* System Info */}
            <div className="bg-gray-900 border-2 border-green-500 rounded-lg p-4">
              <h3 className="text-lg font-bold mb-4 border-b border-green-500 pb-2">SYSTEM INFO</h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-green-600">UPTIME:</span>
                  <span className="font-bold">{new Date().toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600">POWER:</span>
                  <span className="font-bold text-green-400">100%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600">SIGNAL:</span>
                  <span className="font-bold text-green-400">STRONG</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-600">INTERFERENCE:</span>
                  <span className="font-bold text-green-400">NONE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 border-t-2 border-green-500 px-6 py-3 text-center text-xs text-green-600">
          <div className="flex items-center justify-between">
            <div>CLASSIFIED • FOR AUTHORIZED PERSONNEL ONLY</div>
            <div>RADAR SYSTEM v3.0 • {new Date().toLocaleDateString()}</div>
          </div>
        </footer>
      </div>
    </>
  );
}
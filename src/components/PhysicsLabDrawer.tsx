import { useState } from 'react';
import { X, Calculator } from 'lucide-react';
import {
  type CosmicBodyKey,
  debrisKineticEnergyMJ,
  earthEscapeVelocityKms,
  getEventHorizonComparison,
  gravitationalTimeDilation,
  hohmannTransferDays,
  orbitalVelocityKmh,
  orbitalVelocityKms,
  voyagerLightDelayHours,
} from '../game/physics';

interface PhysicsLabDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Interactive Astrophysics Formula Lab drawer allowing players and judges
 * to adjust real orbital parameters and verify every equation live.
 */
export function PhysicsLabDrawer({ open, onClose }: PhysicsLabDrawerProps) {
  const [altitudeKm, setAltitudeKm] = useState(500);
  const [massKg, setMassKg] = useState(0.1);
  const [voyagerAU, setVoyagerAU] = useState(165);
  const [bodyKey, setBodyKey] = useState<CosmicBodyKey>('sgrA');
  const [rRatio, setRRatio] = useState(2.0);

  if (!open) return null;

  const vOrb = orbitalVelocityKms(altitudeKm);
  const vKmh = orbitalVelocityKmh(altitudeKm);
  const energyMJ = debrisKineticEnergyMJ(massKg, vOrb);
  const carEquivalent = (energyMJ / 0.65).toFixed(1);

  const delayHrs = voyagerLightDelayHours(voyagerAU);
  const roundTripHrs = (delayHrs * 2).toFixed(1);

  const escapeV = earthEscapeVelocityKms();
  const marsDays = hohmannTransferDays(1.0, 1.524);

  const horizon = getEventHorizonComparison(bodyKey);
  const dilation = gravitationalTimeDilation(rRatio);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Physics Formula Lab"
    >
      {/* Dimmer */}
      <button
        type="button"
        aria-label="Close Physics Lab overlay"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 cursor-default"
      />

      {/* Panel */}
      <aside className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-[#0B1022] border-l border-white/12 p-5 sm:p-6 shadow-2xl flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-cyan-300" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-100">Physics Formula Lab</h2>
              <p className="text-xs text-slate-400">Live equations backing every courtroom count</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Physics Lab"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 1. Space Junk Kinetic Energy */}
        <section className="rounded-xl bg-[#111831] border border-white/10 p-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-sm font-bold text-cyan-300">
              1. Orbital Debris Kinetic Energy
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-400">KE = ½mv²</span>
          </div>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <span>LEO Altitude</span>
              <span className="font-mono-tech text-cyan-200">{altitudeKm} km</span>
            </div>
            <input
              type="range"
              min={200}
              max={1200}
              step={25}
              value={altitudeKm}
              onChange={(e) => setAltitudeKm(Number(e.target.value))}
              className="tribunal-slider"
              aria-label="LEO Altitude in kilometers"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Debris Mass</span>
              <span className="font-mono-tech text-cyan-200">{massKg.toFixed(2)} kg</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={5}
              step={0.05}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="tribunal-slider"
              aria-label="Debris mass in kilograms"
            />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
            <div>
              <p className="text-[11px] text-slate-400">Orbital Speed</p>
              <p className="font-mono-tech text-base font-bold text-slate-100">
                {vOrb.toFixed(2)} km/s
              </p>
              <p className="font-mono-tech text-[11px] text-slate-400">
                {vKmh.toLocaleString('en-US')} km/h
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Impact Energy</p>
              <p className="font-mono-tech text-base font-bold text-amber-300">
                {energyMJ.toFixed(2)} MJ
              </p>
              <p className="text-[11px] text-slate-400">≈ {carEquivalent}× highway car crash</p>
            </div>
          </div>
        </section>

        {/* 2. Voyager Signal Delay */}
        <section className="rounded-xl bg-[#111831] border border-white/10 p-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-sm font-bold text-amber-300">
              2. Voyager Light-Speed Delay
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-400">t = d / c</span>
          </div>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Distance from Earth</span>
              <span className="font-mono-tech text-amber-200">{voyagerAU} AU</span>
            </div>
            <input
              type="range"
              min={120}
              max={200}
              step={1}
              value={voyagerAU}
              onChange={(e) => setVoyagerAU(Number(e.target.value))}
              className="tribunal-slider"
              aria-label="Voyager distance in AU"
            />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
            <div>
              <p className="text-[11px] text-slate-400">One-Way Delay</p>
              <p className="font-mono-tech text-base font-bold text-slate-100">
                {delayHrs.toFixed(1)} hrs
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Round-Trip Reply</p>
              <p className="font-mono-tech text-base font-bold text-cyan-300">{roundTripHrs} hrs</p>
            </div>
          </div>
        </section>

        {/* 3. Mars Transfer & Escape Velocity */}
        <section className="rounded-xl bg-[#111831] border border-white/10 p-4 space-y-2">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-sm font-bold text-emerald-300">
              3. Earth–Mars Hohmann Transfer
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-400">T = π√(a³/GM☉)</span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <p className="text-[11px] text-slate-400">Escape Velocity</p>
              <p className="font-mono-tech text-base font-bold text-slate-100">
                {escapeV.toFixed(2)} km/s
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Transfer Duration</p>
              <p className="font-mono-tech text-base font-bold text-emerald-300">{marsDays} days</p>
            </div>
          </div>
        </section>

        {/* 4. Event Horizon Comparator */}
        <section className="rounded-xl bg-[#111831] border border-white/10 p-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-sm font-bold text-purple-300">
              4. Schwarzschild Radius
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-400">rₛ = 2GM / c²</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 bg-[#090E1E] p-1 rounded-lg">
            {([
              { key: 'earth', label: 'Earth' },
              { key: 'sun', label: 'Sun' },
              { key: 'sgrA', label: 'Sgr A*' },
            ] as const).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setBodyKey(item.key)}
                className={`py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  bodyKey === item.key
                    ? 'bg-purple-500/25 text-purple-200 border border-purple-400/50'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-1 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">{horizon.label}</span>
              <span className="font-mono-tech text-slate-300">{horizon.massDisplay}</span>
            </div>
            <p className="font-mono-tech text-xl font-bold text-purple-200">
              rₛ = {horizon.radiusDisplay}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">{horizon.comparisonNote}</p>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Orbit distance (r / rₛ)</span>
              <span className="font-mono-tech text-purple-200">{rRatio.toFixed(2)} rₛ</span>
            </div>
            <input
              type="range"
              min={1.05}
              max={10}
              step={0.05}
              value={rRatio}
              onChange={(e) => setRRatio(Number(e.target.value))}
              className="tribunal-slider"
              aria-label="Distance ratio from event horizon"
            />
            <p className="text-xs text-slate-300">
              Time runs <span className="font-mono-tech font-bold text-amber-300">{dilation.toFixed(2)}×</span> slower near the horizon than far in deep space.
            </p>
          </div>
        </section>
      </aside>
    </div>
  );
}

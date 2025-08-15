import { useEffect, useMemo, useState } from "react";
import { generatePassword } from "../utils/passwordUtil.js";

const LS_KEYS = {
	PREFS: "pwgen_prefs",
	LAST: "pwgen_last",
	HISTORY: "pwgen_history"
};

export default function PasswordGenerator() {
	const [length, setLength] = useState(12);
	const [lower, setLower] = useState(true);
	const [upper, setUpper] = useState(true);
	const [numbers, setNumbers] = useState(true);
	const [symbols, setSymbols] = useState(false);
	const [password, setPassword] = useState("");
	const [history, setHistory] = useState([]);

	useEffect(() => {
		try {
			const prefs = JSON.parse(localStorage.getItem(LS_KEYS.PREFS) || "null");
			const last = localStorage.getItem(LS_KEYS.LAST) || "";
			const hist = JSON.parse(localStorage.getItem(LS_KEYS.HISTORY) || "");

			if (prefs) {
				setLength(prefs.length ?? 12);
				setLower(prefs.lower ?? true);
				setUpper(prefs.upper ?? true);
				setNumbers(prefs.numbers ?? true);
				setSymbols(prefs.symbols ?? false);
			}
			if (last) setPassword(last);
			if (Array.isArray(hist)) setHistory(hist);
		} catch {
			// Ignora errores de parseo
		}
	}, []);

	// Guarda preferencias
	useEffect(() => {
		const prefs = { length, lower, upper, numbers, symbols };
		localStorage.setItem(LS_KEYS.PREFS, JSON.stringify(prefs));
	}, [length, lower, upper, numbers, symbols]);

	const canGenerate = useMemo(
		() => lower || upper || numbers || symbols,
		[lower, upper, numbers, symbols]
	);

	const handleGenerate = () => {
		if (!canGenerate) {
			alert("Selecciona al menos un conjunto de caracteres");
			return;
		}
		const pwd = generatePassword({
			length,
			useLower: lower,
			useUpper: upper,
			useNumbers: numbers,
			useSymbols: symbols
		});
		setPassword(pwd);
		localStorage.setItem(LS_KEYS.LAST, pwd);
		const next = [pwd, ...history].slice(0, 10);
		setHistory(next);
		localStorage.setItem(LS_KEYS.HISTORY, JSON.stringify(next));
	};

	const handleCopy = async () => {
		if (!password) return;
		try {
			await navigator.clipboard.writeText(password);
			// Feedback minimo y no intrusivo
			alert("Contraseña copiada al portapapeles.");
		} catch {
			// Fallback
			const el = document.createElement("textarea");
			el.value = password;
			document.body.appendChild(el);
			el.select();
			document.execCommand("copy");
			document.body.removeChild(el);
			alert("Contraseña copiada.");
		}
	};

	const handleClear = () => {
		setPassword("");
	};

	const handleClearAll = () => {
		setPassword("");
		setHistory([]);
		localStorage.removeItem(LS_KEYS.LAST);
		localStorage.removeItem(LS_KEYS.HISTORY);
	};

	return (
		<section className="card">
			<h1 className="text-2xl md:text-3xl font-semibold text-center mb-6">
				Generador de Contraseñas
			</h1>
			<div className="grid sm:grid-cols-2 gap-4">
				<div className="flex flex-col gap-2">
					<label className="text-sm font-medium text-semibold">Longitud: {length}</label>
					<input type="range" min="6" max="64" value={length} 
					onChange={(e) => setLength(Number(e.target.value))}
					className="w-full accent-indigo-600"
					/>
					<div className="grid grid-cols-2 gap-2 mt-2">
						<label className="inline-flex items-center gap-2">
							<input type="checkbox" checked={lower}
							onChange={(e) => setLower(e.target.checked)}
							className="accent-indigo-600"
							/>
							<span>Mayúsculas (A-Z)</span>
						</label>

						<label className="inline-flex items-center gap-2">
							<input type="checkbox" checked={symbols}
							onChange={(e) => setSymbols(e.target.checked)}
							className="accent-indigo-600"
							/>
							<span>Símbolos (!@#$...)</span>
						</label>
					</div>

					<button onClick={handleGenerate}
					className="mt-4 inline-flex justify-center items-center px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:scale-[.99] transition"
					disabled={!canGenerate}
					>
						Generar
					</button>
				</div>

				<div className="flex flex-col gap-3">
					<label className="text-sm font-medium  text-semibold">Contraseña Generada</label>
					<div className="flex gap-2">
						<input type="text" value={password} onChange={(e) => setPassword(e.target.value)}
						placeholder="Tu contraseña aparecerá aquí."
						className="flex-1 px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
						/>
					<button onClick={handleCopy} className="px-3 py-2 rounded-xl hover:bg-gray-50 text-semibold"
					disabled={!password} title="Copiar"
					>
						Copiar
					</button>
					<button onClick={handleCopy} className="px-3 py-2 rounded-xl hover:bg-gray-50 text-semibold"
					title="Limpiar campo"
					>
						Limpiar
					</button>
					</div>

					<div className="flex items-center justify-between">
						<span className="text-sm text-gray-500 text-semibold">
							Fuerza (aprox.):{" "}
							<strong>
								{password.length >= 16
								? "Alta"
								: password.length >= 12
								? "Media"
								: password
								? "Baja"
								: "-"}
							</strong>
						</span>
					<button
					onClick={handleClearAll} className="text-sm underline-offset-4 hover:no-underline text-semibold"
					title="Borrar historial guardado"
					>
						Borrar Historial
					</button>
					</div>

				<div>
					<h2 className="text-sm font-medium mb-2">Historial (Últimos 10)</h2>
					<ul className="max-h-40 overflow-auto space-y-1 text-sm text-semibold">
						{history.length === 0 && (
							<li className="text-gray-500">Sin contraseñas aún.</li>
						)}
						{history.map((item, idx) => (
							<li key={`${item}-${idx}`}
							className="flex items-center justify-between gap-2 border rounded-lg px-2 py-1"
							>
								<span className="truncate">{item}</span>
								<button className="text-xs border rounded px-2 py-0.5 hover:bg-gray-50"
								onClick={async () => {
									try {
										await navigator.clipboard.writeText(item);
										alert("Copiada al portapapeles.");
									} catch {}
								}}
								>
									Copiar
								</button>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
		</section>
	);
}
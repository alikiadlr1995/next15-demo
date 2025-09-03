export async function sleep(ms: number) { await new Promise(r => setTimeout(r, ms)); }
export async function SlowA(){ await sleep(1000); return <div className="p-4 rounded-xl border">بخش A (تاخیر 1 ثانیه)</div>; }
export async function SlowB(){ await sleep(2000); return <div className="p-4 rounded-xl border">بخش B (تاخیر 2 ثانیه)</div>; }

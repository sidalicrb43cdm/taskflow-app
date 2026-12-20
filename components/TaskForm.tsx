export default function TaskForm() {
  return (
    <div className="space-y-5">
      <input 
        type="text" 
        placeholder="Ajouter une nouvelle tâche..." 
        className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-slate-700"
      />
      <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all active:translate-y-0">
        Ajouter la tâche
      </button>
    </div>
  );
}
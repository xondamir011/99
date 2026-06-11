import { Users } from "lucide-react";

export default function Sidebar({ groups, selected, setSelected }) {
  return (
    <div className="w-64 bg-white border-r min-h-screen p-4">

      {groups.map((g) => (
        <div key={g.id}
          onClick={() => setSelected(g)}
          className={`flex flex-col items-center gap-3 p-3 w-30 ml-10 mt-3 text-[#004466] font-bold rounded cursor-pointer mb-2 
          ${selected?.id === g.id ? "bg-[#004466] text-white" : "hover:bg-gray-100"}`}>
          <Users size={18} />
          <span>{g.name}</span>
        </div>
      ))}

    </div>
  );
}
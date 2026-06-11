import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StudentTable from "../components/StudentsTable";

export default function Dashboard({ user, lang, setLang, handleLogout }) {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
  if (!user) return;

  axios.get(`http://localhost:8000/groups?mentorId=${user.mentorId}`)
    .then((res) => {
      setGroups(res.data);

      if (res.data.length > 0) {
        setSelected(res.data[0]);
      }
    });
}, [user]);

  useEffect(() => {
    if (selected) {
    axios.get(`http://localhost:8000/students/${selected.id}`)
      .then((res) => {
        setStudents(res.data); 
      });
    }
  }, [selected]);

  return (
    <div>
      <Navbar user={user} setLang={setLang} lang={lang} handleLogout={handleLogout}/>

      <div className="flex">
        <Sidebar groups={groups}
          selected={selected}
          setSelected={setSelected}/>

        <div className="flex-1 bg-gray-100 min-h-screen p-6">

          <div className="grid grid-cols-5 gap-4 mb-6">

            <div className="bg-white p-4 rounded shadow">
              <p className="text-[#004466] font-bold">Yo‘nalish</p>
              <h2 className="font-bold text-cyan-400">
                {selected?.course}
              </h2>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-[#004466] font-bold">Darslar soni</p>
              <h2 className="font-bold text-cyan-400">
                {selected?.lessons}
              </h2>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-[#004466] font-bold">Dars vaqti</p>
              <h2 className="font-bold text-cyan-400">
                {selected?.time}
              </h2>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-[#004466] font-bold">Dars kunlari</p>
              <h2 className="font-bold text-cyan-400">
                {selected?.days}
              </h2>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p className="text-[#004466] font-bold">Xona</p>
              <h2 className="font-bold text-cyan-400">
                {selected?.room}
              </h2>
            </div>

          </div>

          <StudentTable students={students} groupId ={selected?.id} setStudents={setStudents}/>

        </div>
      </div>
    </div>
  );
}
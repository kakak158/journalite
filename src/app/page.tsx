"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserData {
  id: string;
  title: string;
  noteContent: string;
  lastEdited: string;
}

export default function Home() {
  const [view, setView] = useState("grid");
  const router = useRouter();

  const [userData, setUserData] = useState<UserData[]>([
    {
      id: "note1",
      title: "First Day at School",
      noteContent:
        "I was nervous at first, but everything turned out great. Met new friends and even answered a question in class! The classrooms were bigger than I expected, and the teachers seemed really supportive. At lunch, I sat with a group of people who were also new, and we talked about our hobbies and favorite games. By the end of the day, I felt a lot more confident and excited to come back tomorrow.",
      lastEdited: "21/03/25 at 14:36",
    },
    {
      id: "note2",
      title: "Football Practice",
      noteContent:
        "Training was intense today. Coach made us run extra laps, but I feel like I'm improving a lot. We practiced passing drills, defensive positioning, and quick sprints across the field. My legs were completely exhausted by the end, but I could tell my stamina is getting better. I need to keep pushing myself if I want to make the starting team.",
      lastEdited: "22/03/25 at 17:10",
    },
    {
      id: "note3",
      title: "Late Night Thoughts",
      noteContent:
        "Couldn't sleep again. Started thinking about life, goals, and what I want to achieve this year. It's strange how everything feels clearer at night, like my brain is finally quiet enough to focus. I wrote down a few ideas for projects and goals, but I also realized I need better routines during the day. Maybe tomorrow I'll start fixing that.",
      lastEdited: "23/03/25 at 01:22",
    },
    {
      id: "note4",
      title: "Coding Session",
      noteContent:
        "Worked on my React app today. Finally understood how state works properly. Feeling proud. I spent a lot of time debugging small issues that didn't make sense at first, but eventually things clicked. I also cleaned up my UI and made the layout more consistent. It still needs work, but it's definitely improving.",
      lastEdited: "24/03/25 at 19:45",
    },
    {
      id: "note5",
      title: "Weekend Plans",
      noteContent:
        "Planning to relax this weekend, maybe watch a movie and do some light revision. I don't want to completely waste the time, so I'll probably set a small schedule to balance things out. Maybe I can also work on my coding project for a bit and make some progress. The goal is to rest without losing momentum.",
      lastEdited: "25/03/25 at 12:05",
    },
    {
      id: "note6",
      title: "Game Idea",
      noteContent:
        "Thought of a new game concept: a farming RPG where you build alliances and conquer other lands. The player would start with a small farm and gradually expand by trading, negotiating, or even battling neighboring farms. I think adding story elements and character relationships would make it more engaging. This could actually turn into a serious project if I plan it well.",
      lastEdited: "26/03/25 at 15:30",
    },
    {
      id: "note7",
      title: "Study Session",
      noteContent:
        "Revised maths and science today. Still need to work on tricky algebra questions. Some topics are starting to make more sense, but others still feel confusing. I think I need to do more practice questions instead of just reading notes. Consistency is probably the most important thing right now.",
      lastEdited: "27/03/25 at 18:20",
    },
    {
      id: "note8",
      title: "Random Thoughts",
      noteContent:
        "Why do we always feel more motivated at night? Need to fix my sleep schedule. I keep telling myself I'll sleep earlier, but it never actually happens. Maybe I should start by setting a strict cutoff time for screens. If I can fix this, everything else might become easier.",
      lastEdited: "28/03/25 at 23:11",
    },
    {
      id: "note9",
      title: "UI Improvements",
      noteContent:
        "Made the UI cleaner today. Added spacing, better fonts, and hover effects. Looks much better now. I also experimented with different layouts to see what feels more natural. There are still small details to tweak, but the overall design is starting to feel more polished and professional.",
      lastEdited: "29/03/25 at 16:42",
    },
    {
      id: "note10",
      title: "Big Goals",
      noteContent:
        "I want to get all 9s in my GCSEs. Need to stay consistent and avoid distractions. It's a big goal, but definitely achievable if I plan properly. I should break it down into smaller daily tasks and track my progress. Discipline is going to matter more than motivation.",
      lastEdited: "30/03/25 at 20:00",
    },
    {
      id: "note11",
      title: "YouTube Idea",
      noteContent:
        "Thinking of starting a series: 'How NOT to Make a Game'. Could actually be fun. I can show mistakes, failed attempts, and what I learn along the way. It might even make the content more relatable and entertaining. I just need to actually start instead of overthinking it.",
      lastEdited: "31/03/25 at 21:15",
    },
  ]);
  useEffect(() => {
    const saved = localStorage.getItem("userData");
    if (saved) {
      setUserData(JSON.parse(saved));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(userData));
  }, [userData]);

  const parseDate = (str: string) => {
    // format: "DD/MM/YY at HH:MM"
    const [datePart, timePart] = str.split(" at ");
    const [day, month, year] = datePart.split("/").map(Number);
    const [hour, minute] = timePart.split(":").map(Number);

    return new Date(2000 + year, month - 1, day, hour, minute);
  };

  const sortedData = [...userData].sort(
    (a, b) =>
      parseDate(b.lastEdited).getTime() - parseDate(a.lastEdited).getTime(),
  );

  return (
    <div className="p-6">
      <h1 className="text-5xl font-black text-center mb-10 pb-5 border-b border-gray-200">
        Welcome back, Kanyechi! 👋
      </h1>
      <div className="flex justify-end mb-6">
        <div className="p-2 rounded-full bg-gray-100">
          <button
            className={
              view === "grid"
                ? "bg-green-600 px-4 py-2 rounded-full text-white font-bold"
                : "px-4 py-2 font-bold"
            }
            onClick={() => {
              setView("grid");
            }}
          >
            Grid
          </button>
          <button
            className={
              view === "list"
                ? "bg-green-600 px-4 py-2 rounded-full text-white font-bold"
                : "px-4 py-2 font-bold"
            }
            onClick={() => {
              setView("list");
            }}
          >
            List
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {view === "grid"
          ? sortedData.map((data, index) => {
              return (
                <div
                  key={index}
                  className="bg-gray-50 w-full min-h-70 px-6 pb-6 shadow-2xl border border-gray-600/10 rounded-3xl hover:border-gray-600/20 hover:-translate-y-0.5"
                >
                  <p className="text-gray-500 text-xs text-right mt-4 mb-2">
                    last edited {data.lastEdited}
                  </p>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h1 className="text-3xl font-bold mb-2 truncate">
                        {data.title}
                      </h1>
                      <p className="text-gray-500 mb-6 line-clamp-5">
                        {data.noteContent}
                      </p>
                    </div>
                    <button
                      className="bg-gray-50 w-full p-3 shadow-2xl border border-gray-600/10 rounded-2xl text-xl text-gray-600 hover:text-gray-800 hover:border-gray-600/20 active:scale-95"
                      onClick={() => {
                        router.push(`/notes/${data.id}`);
                      }}
                    >
                      Open
                    </button>
                  </div>
                </div>
              );
            })
          : null}
      </div>
      <div className="flex flex-col gap-6">
        {view === "list"
          ? sortedData.map((data, index) => {
              return (
                <div
                  key={index}
                  className="w-full px-6 pb-6 border-b border-gray-300 "
                >
                  <p className="text-gray-500 text-xs text-right mt-4 mb-2">
                    last edited {data.lastEdited}
                  </p>
                  <div className="flex justify-between flex-col lg:flex-row">
                    <h1 className="text-3xl lg:text-5xl font-bold mb-2 truncate">
                      {data.title}
                    </h1>
                    <button className="bg-gray-50 p-3 px-20 shadow-2xl border border-gray-600/10 rounded-2xl text-xl text-gray-600 hover:text-gray-800 hover:border-gray-600/20 active:scale-95">
                      Open
                    </button>
                  </div>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { clinicOptions,  schedule } from "../Navlinks";
import { FiChevronDown as ChevronDown } from "react-icons/fi";
import blue from "../../assets/blue.png";

type EventType = {
  clinic: string;
  type: string;
  time: string;
  doctor: string;
};

type HoveredEventType = (EventType & { pos: string }) | null;

const ScheduleTable = () => {
  const [selectedClinic, setSelectedClinic] = useState("All Events");
  const [hoveredEvent, setHoveredEvent] = useState<HoveredEventType>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const isTouchDevice = () => {
      return "ontouchstart" in window || navigator.maxTouchPoints > 0;
    };
    setIsTouch(isTouchDevice());
  }, []);

  return (
    <div className=" bg-white ">
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Client</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Client
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col container mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-7">
          <div
            className={`relative w-full max-w-xs mb-6 z-30 group`}
            onMouseEnter={() => !isTouch && setOpen(true)}
            onMouseLeave={() => !isTouch && setOpen(false)}
          >
            <button
              onClick={() => isTouch && setOpen((prev) => !prev)}
              className="w-full bg-white text-gray-700 border border-gray-300 p-3 rounded-md flex items-center justify-between shadow-sm hover:shadow-md transition duration-200"
            >
              <span>{selectedClinic}</span>
              <ChevronDown size={20} />
            </button>

            <div
              className={`absolute mt-1 w-full bg-white border shadow-lg rounded-md overflow-hidden transition-all duration-300 ease-in-out
          ${
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-2"
          }
        `}
            >
              {clinicOptions.map((option: string) => (
                <div
                  key={option}
                  onClick={() => {
                    setSelectedClinic(option);
                    setOpen(false); 
                  }}
                  className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 transition duration-150 ${
                    selectedClinic === option ? "bg-blue-100 font-semibold" : ""
                  }`}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
            <div className="bg-gray-50 mt-12 h-25 rounded-md flex items-center justify-center">
               <h1 className="flex items-center justify-center text-gray-500 text-xl font-semibold">08.00</h1>
            </div>
          {schedule.map((day: any) => (
            <div key={day.day}>
              <div className="text-center font-semibold text-gray-700 border-b pb-2 mb-3">
                {day.day}
              </div>

              {day.events
                .filter(
                  (e: any) =>
                    selectedClinic === "All Events" ||
                    e.clinic === selectedClinic
                )
                .map((event: any, idx: number) => (
                  <div
                    key={idx}
                    onMouseEnter={() =>
                      setHoveredEvent({ ...event, pos: `${day.day}-${idx}` })
                    }
                    onMouseLeave={() => setHoveredEvent(null)}
                    className="relative bg-blue-600 text-white text-sm mb-3 p-3 rounded-md cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                  >
                    <div className="font-medium text-xs mb-1">
                      {event.clinic}
                    </div>
                    <div className="italic text-xs">{event.type}</div>
                    <div className="font-bold mt-1">{event.time}</div>
                    <div className="text-xs mt-1">{event.doctor}</div>

                    {hoveredEvent?.pos === `${day.day}-${idx}` && (
                      <div className=" left-1/2 -translate-x-1/2 top-full mt-2 w-64 p-4 bg-white border shadow-xl rounded-md text-gray-800 z-50 animate-fade-in">
                        <div className="font-bold text-blue-600 mb-1">
                          {hoveredEvent.clinic}
                        </div>
                        <div className="text-sm">Type: {hoveredEvent.type}</div>
                        <div className="text-sm">Time: {hoveredEvent.time}</div>
                        <div className="text-sm">
                          Doctor: {hoveredEvent.doctor}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScheduleTable;

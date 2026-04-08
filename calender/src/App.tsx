import InteractiveWallCalendar from "./features/calendar/InteractiveWallCalendar";

function App() {
  return (
    <main className="relative flex min-h-screen items-start justify-center overflow-x-hidden bg-[#d6cfc3] px-3 pb-16 pt-6 print:min-h-0 print:bg-white print:px-4 print:pb-6 print:pt-4 sm:px-6 sm:pt-8 lg:pt-10">
      <InteractiveWallCalendar />
    </main>
  );
}

export default App;

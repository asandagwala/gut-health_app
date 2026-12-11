import { TodayView } from "./TodayView";

// The Today tab (the home screen). See TodayView for what it shows.
export default function TodayPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 md:px-8 md:pt-12">
      <TodayView />
    </div>
  );
}

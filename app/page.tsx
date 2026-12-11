import { TodayView } from "./TodayView";

// The Today tab (the home screen). TodayView sets its own width, because the
// first-visit welcome runs edge to edge while the daily screen is a narrow column.
export default function TodayPage() {
  return <TodayView />;
}

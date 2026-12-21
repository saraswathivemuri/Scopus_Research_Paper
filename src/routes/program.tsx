import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";
import { Bar, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/program")({
  validateSearch: (search: Record<string, unknown>): { day?: number } =>
    Number(search["day"]) === 2 ? { day: 2 } : {},
  head: () =>
    seo(
      "Tentative Program",
      "Two-day agenda for ICDMBT-27: registration, plenary, technical sessions and closing.",
    ),
  component: Program,
});

const day1 = [
  ["9:00 AM - 9:30 AM", "Registration"],
  ["9:30 AM - 9:45 AM", "Tea Break"],
  ["9:45 AM - 10:30 AM", "Welcome and Opening Plenary Session"],
  ["10:30 AM - 1:00 PM", "Concurrent Technical Session-1"],
  ["1:00 PM - 1:30 PM", "Lunch Break"],
  ["1:30 PM - 5:00 PM", "Concurrent Technical Session-2"],
  ["4:05 PM - 4:15 PM", "Group Photo"],
] as const;
const day2 = [
  ["9:00 AM - 9:30 AM", "Registration"],
  ["9:30 AM - 9:45 AM", "Tea Break"],
  ["9:45 AM - 10:30 AM", "Welcome and Opening Plenary Session"],
  ["10:30 AM - 1:00 PM", "Concurrent Technical Session-3"],
  ["1:00 PM - 1:30 PM", "Lunch Break"],
  ["1:30 PM - 5:00 PM", "Concurrent Technical Session-4"],
  ["4:05 PM - 4:15 PM", "Vote of Thanks"],
] as const;

function Program() {
  const { day } = Route.useSearch();
  const rows = day === 2 ? day2 : day1;
  const tab = (active: boolean) =>
    `inline-flex min-h-10 items-center px-4 text-sm transition-colors ${
      active ? "bg-[#36898b] font-bold text-white" : "bg-[#e9e9e9] text-ink hover:bg-white"
    }`;
  return (
    <Page showSideExtras={false}>
      <Panel className="bg-[#e5e5e5] p-3">
        <Bar as="h1" tone="black">
          Agenda
        </Bar>
        <div role="tablist" aria-label="Conference day" className="mt-4 flex gap-1">
          <Link to="/program" role="tab" aria-selected={day !== 2} className={tab(day !== 2)}>
            Day 1
          </Link>
          <Link
            to="/program"
            search={{ day: 2 }}
            role="tab"
            aria-selected={day === 2}
            className={tab(day === 2)}
          >
            Day 2
          </Link>
        </div>
        <table className="w-full border-collapse text-[13px] text-white">
          <colgroup>
            <col className="w-[38%]" />
            <col />
          </colgroup>
          <tbody>
            {rows.map(([time, what]) => (
              <tr key={time} className="border-b border-white/80 bg-[#008080]">
                <th scope="row" className="px-2 py-2 text-left font-bold sm:px-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
                    {time}
                  </span>
                </th>
                <td className="px-2 py-2 text-left sm:px-3">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </Page>
  );
}

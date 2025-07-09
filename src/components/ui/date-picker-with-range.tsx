// "use client";

// import * as React from "react";
// import { DateRange } from "react-day-picker";
// import { CalendarIcon } from "lucide-react";
// import { format } from "date-fns";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { addDays } from "date-fns";

// interface DatePickerWithRangeProps {
//   date: DateRange | undefined;
//   setDate: (range: DateRange | undefined) => void;
// }

// export function DatePickerWithRange({
//   date,
//   setDate,
// }: DatePickerWithRangeProps) {
//   return (
//     <div className={cn("grid gap-2")}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             id="date"
//             variant={"outline"}
//             className={cn(
//               "w-[260px] justify-start text-left font-normal",
//               !date && "text-muted-foreground"
//             )}
//           >
//             <CalendarIcon className="mr-2 h-4 w-4" />
//             {date?.from ? (
//               date.to ? (
//                 <>
//                   {format(date.from, "LLL dd, y")} -{" "}
//                   {format(date.to, "LLL dd, y")}
//                 </>
//               ) : (
//                 format(date.from, "LLL dd, y")
//               )
//             ) : (
//               <span>Select date range</span>
//             )}
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-0" align="end">
//           <Calendar
//             initialFocus
//             mode="range"
//             defaultMonth={date?.from}
//             selected={date}
//             onSelect={setDate}
//             numberOfMonths={2}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }

// components/ui/date-picker-with-range.tsx

"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";
import { CalendarIcon } from "lucide-react";
import "react-datepicker/dist/react-datepicker.css";

type DateRange = {
  from: Date | null;
  to: Date | null;
};

type Props = {
  date: DateRange | undefined;
  setDate: (range: DateRange) => void;
};

export function DatePickerWithRange({ date, setDate }: Props) {
  const [startDate, setStartDate] = useState<Date | null>(date?.from || null);
  const [endDate, setEndDate] = useState<Date | null>(date?.to || null);

  const handleChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
    setDate({ from: start, to: end });
  };

  return (
    <div className="relative">
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={handleChange}
        isClearable
        placeholderText="Select date range"
        className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
      />
      <CalendarIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { CalendarPlus, Calendar, ChevronDown, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

interface AddToCalendarProps {
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  venue: string;
  venueAddress?: string;
  className?: string;
  variant?: "button" | "link" | "icon";
}

type CalendarType = "google" | "apple" | "outlook" | "ics";

export function AddToCalendar({
  title,
  description,
  startDate,
  endDate,
  venue,
  venueAddress,
  className = "",
  variant = "button",
}: AddToCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<CalendarType | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Format dates for different calendar services
  const formatGoogleDate = (date: string) => {
    return new Date(date).toISOString().replace(/-|:|\.\d{3}/g, "");
  };

  const formatOutlookDate = (date: string) => {
    return new Date(date).toISOString();
  };

  const formatICSDate = (date: string) => {
    return new Date(date)
      .toISOString()
      .replace(/-|:|\.\d{3}/g, "")
      .slice(0, -1);
  };

  const location = venueAddress ? `${venue}, ${venueAddress}` : venue;
  const eventDescription =
    description || `${title} featuring ${siteConfig.name} at ${venue}`;
  const start = new Date(startDate);
  const end = endDate
    ? new Date(endDate)
    : new Date(start.getTime() + 2 * 60 * 60 * 1000); // Default 2 hours

  const generateGoogleCalendarUrl = () => {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${formatGoogleDate(startDate)}/${formatGoogleDate(end.toISOString())}`,
      details: eventDescription,
      location: location,
      sf: "true",
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const generateOutlookUrl = () => {
    const params = new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: title,
      startdt: formatOutlookDate(startDate),
      enddt: formatOutlookDate(end.toISOString()),
      body: eventDescription,
      location: location,
    });
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  };

  const generateICSContent = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Creative Stack//Event//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `DTSTART:${formatICSDate(startDate)}Z`,
      `DTEND:${formatICSDate(end.toISOString())}Z`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${eventDescription.replace(/\n/g, "\\n")}`,
      `LOCATION:${location}`,
      `UID:${Date.now()}@${siteConfig.url?.replace(/https?:\/\//, "") || "event"}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    return icsContent;
  };

  const downloadICS = () => {
    const icsContent = generateICSContent();
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCopied("ics");
    setTimeout(() => setCopied(null), 2000);
  };

  const handleCalendarClick = (type: CalendarType) => {
    switch (type) {
      case "google":
        window.open(
          generateGoogleCalendarUrl(),
          "_blank",
          "noopener,noreferrer",
        );
        break;
      case "outlook":
        window.open(generateOutlookUrl(), "_blank", "noopener,noreferrer");
        break;
      case "apple":
      case "ics":
        downloadICS();
        break;
    }
    setCopied(type);
    setTimeout(() => {
      setCopied(null);
      setIsOpen(false);
    }, 1500);
  };

  const calendarOptions = [
    { type: "google" as CalendarType, label: "Google Calendar", icon: "G" },
    { type: "apple" as CalendarType, label: "Apple Calendar", icon: "" },
    { type: "outlook" as CalendarType, label: "Outlook", icon: "O" },
    { type: "ics" as CalendarType, label: "Download .ics", icon: "+" },
  ];

  const buttonClasses = {
    button:
      "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-stroke-subtle bg-surface-secondary/50 px-4 py-2 text-sm font-medium text-content-secondary transition-all hover:border-[var(--primary)]/30 hover:text-[var(--primary)]",
    link: "inline-flex items-center gap-2 text-sm text-content-secondary transition-colors hover:text-[var(--primary)]",
    icon: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke-subtle bg-surface-secondary/50 text-content-secondary transition-all hover:border-[var(--primary)]/30 hover:text-[var(--primary)]",
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={buttonClasses[variant]}
        aria-label="Add to calendar"
        aria-expanded={isOpen}
      >
        <CalendarPlus className="h-4 w-4" />
        {variant !== "icon" && (
          <>
            <span>Add to Calendar</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary/95 shadow-xl backdrop-blur-xl">
          <div className="p-1">
            {calendarOptions.map((option) => (
              <button
                key={option.type}
                onClick={() => handleCalendarClick(option.type)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-content-secondary transition-colors hover:bg-surface-tertiary hover:text-content"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-secondary text-xs font-medium">
                  {option.type === "apple" ? (
                    <Calendar className="h-3.5 w-3.5" />
                  ) : option.type === "ics" ? (
                    <CalendarPlus className="h-3.5 w-3.5" />
                  ) : (
                    option.icon
                  )}
                </span>
                <span className="flex-1">{option.label}</span>
                {copied === option.type && (
                  <Check className="h-4 w-4 text-emerald-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

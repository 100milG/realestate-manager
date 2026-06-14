import { useState } from "react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Calendar, Clock, CheckCircle, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const slots = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "02:00 PM", "03:00 PM",
  "04:00 PM", "05:00 PM", "06:00 PM",
];

const unavailable = [2, 5, 8];

type Step = "calendar" | "slots" | "details" | "otp" | "confirmed";

export function ScheduleVisitPage() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("calendar");
  const [otp, setOtp] = useState("");
  const [visitType, setVisitType] = useState<"in-person" | "virtual">("in-person");

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-16 space-y-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Schedule a Visit</span>
          </div>
          <h1 className="text-3xl tracking-tight">Modern Luxury Villa</h1>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4" />
            Whitefield, Bangalore
          </div>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center gap-2">
          {(["calendar", "slots", "details", "otp", "confirmed"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full transition-all ${step === s ? "bg-primary w-6" : ["calendar","slots","details","otp","confirmed"].indexOf(step) > i ? "bg-primary/50" : "bg-muted"}`} />
            </div>
          ))}
        </div>

        {step === "calendar" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Visit type */}
            <div className="flex gap-3">
              {(["in-person", "virtual"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setVisitType(t)}
                  className={`flex-1 py-3 rounded-2xl border text-sm capitalize transition-all ${visitType === t ? "bg-primary text-primary-foreground border-primary" : "border-silver/20/60 text-muted-foreground hover:border-primary/50"}`}
                >
                  {t === "in-person" ? "In-Person Visit" : "Virtual Tour"}
                </button>
              ))}
            </div>

            {/* Calendar */}
            <div className="p-6 rounded-3xl bg-muted/30 border border-silver/20/50 space-y-5">
              <div className="flex items-center justify-between">
                <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-medium">{MONTHS[month]} {year}</span>
                <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1">
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-xs text-muted-foreground py-2">{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                  const isSelected = selectedDay === day;
                  return (
                    <button
                      key={day}
                      disabled={isPast}
                      onClick={() => setSelectedDay(day)}
                      className={`w-full aspect-square rounded-xl text-sm transition-all ${isPast ? "text-muted-foreground/30 cursor-not-allowed" : isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              disabled={!selectedDay}
              onClick={() => setStep("slots")}
              className="w-full h-12 rounded-2xl"
            >
              Continue to Time Slots
            </Button>
          </motion.div>
        )}

        {step === "slots" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Available slots for {MONTHS[month]} {selectedDay}, {year}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {slots.map((s, i) => {
                const isUnavailable = unavailable.includes(i);
                return (
                  <button
                    key={s}
                    disabled={isUnavailable}
                    onClick={() => setSelectedSlot(s)}
                    className={`py-3 rounded-2xl text-sm border transition-all ${isUnavailable ? "border-silver/20/30 text-muted-foreground/30 cursor-not-allowed" : selectedSlot === s ? "bg-primary text-primary-foreground border-primary" : "border-silver/20/60 hover:border-primary/50 text-foreground"}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("calendar")} className="flex-1 h-12 rounded-2xl">Back</Button>
              <Button disabled={!selectedSlot} onClick={() => setStep("details")} className="flex-1 h-12 rounded-2xl">Continue</Button>
            </div>
          </motion.div>
        )}

        {step === "details" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 space-y-2">
              <p className="text-sm font-medium">Visit Summary</p>
              <p className="text-sm text-muted-foreground">{MONTHS[month]} {selectedDay}, {year} · {selectedSlot} · {visitType === "in-person" ? "In-Person" : "Virtual"}</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm text-muted-foreground">Full Name</label>
                <Input className="h-12 rounded-2xl" placeholder="Your name" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-muted-foreground">Mobile Number</label>
                <Input className="h-12 rounded-2xl" placeholder="+91 XXXXX XXXXX" type="tel" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-muted-foreground">Notes for the agent (optional)</label>
                <Input className="h-12 rounded-2xl" placeholder="Any specific requirements..." />
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("slots")} className="flex-1 h-12 rounded-2xl">Back</Button>
              <Button onClick={() => setStep("otp")} className="flex-1 h-12 rounded-2xl">Send OTP</Button>
            </div>
          </motion.div>
        )}

        {step === "otp" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="text-center space-y-2">
              <p className="font-medium">Verify your number</p>
              <p className="text-sm text-muted-foreground">Enter the 6-digit OTP sent to your mobile</p>
            </div>
            <Input
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              className="h-16 rounded-2xl text-center text-2xl tracking-[0.5em]"
              placeholder="· · · · · ·"
              type="number"
            />
            <Button
              disabled={otp.length < 6}
              onClick={() => setStep("confirmed")}
              className="w-full h-12 rounded-2xl"
            >
              Confirm Visit
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Didn't receive?{" "}
              <button className="text-primary hover:underline">Resend OTP</button>
            </p>
          </motion.div>
        )}

        {step === "confirmed" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-8"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-emerald-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-medium">Visit Confirmed!</h2>
              <p className="text-muted-foreground">Your {visitType === "in-person" ? "in-person visit" : "virtual tour"} has been scheduled.</p>
            </div>
            <div className="p-5 rounded-2xl bg-muted/30 border border-silver/20/50 text-left space-y-2 max-w-sm mx-auto">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Property</span>
                <span className="font-medium">Modern Luxury Villa</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">{MONTHS[month]} {selectedDay}, {year}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">{selectedSlot}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="secondary" className="text-emerald-600">Confirmed</Badge>
              </div>
            </div>
            <Button variant="outline" onClick={() => setStep("calendar")} className="rounded-2xl">
              Schedule Another Visit
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

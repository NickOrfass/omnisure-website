import {
  Accessibility, Activity, Baby, BedDouble, Briefcase, CalendarClock, Car, Check, ClipboardList, CloudRain, Coins,
  Droplets, FileCheck2, FileText, Flame, Globe, GraduationCap, Hammer, Heart, HeartPulse, Headset, History, Home,
  Hospital, KeyRound, Landmark, LifeBuoy, Lock, Luggage, MapPin, Mountain, Phone, Pill, Plane, Receipt, Repeat, Scale,
  ShieldCheck, Sofa, Sparkles, SlidersHorizontal, Stethoscope, Sun, TicketCheck, Undo2, UserRound, Users, Wallet,
} from "lucide-react";

// Τα εικονίδια των σελίδων ασφάλισης αναφέρονται στα αρχεία περιεχομένου με το όνομά τους.
export const ICONS = {
  Accessibility, Activity, Baby, BedDouble, Briefcase, CalendarClock, Car, Check, ClipboardList, CloudRain, Coins,
  Droplets, FileCheck2, FileText, Flame, Globe, GraduationCap, Hammer, Heart, HeartPulse, Headset, History, Home,
  Hospital, KeyRound, Landmark, LifeBuoy, Lock, Luggage, MapPin, Mountain, Phone, Pill, Plane, Receipt, Repeat, Scale,
  ShieldCheck, Sofa, Sparkles, SlidersHorizontal, Stethoscope, Sun, TicketCheck, Undo2, UserRound, Users, Wallet,
};

export const iconFor = (name) => ICONS[name] ?? ShieldCheck;

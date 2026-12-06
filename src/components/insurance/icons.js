import {
  Accessibility, Activity, Baby, BedDouble, Briefcase, CalendarClock, Car, Check, ClipboardList, CloudRain, Coins,
  Droplets, FileCheck2, FileText, Flame, Globe, GraduationCap, Hammer, Heart, HeartPulse, Headset, History, Home,
  Hospital, KeyRound, Landmark, LifeBuoy, Lock, Luggage, MapPin, Mountain, Phone, Pill, Plane, Receipt, Repeat, Route, Scale,
  ShieldCheck, Sofa, Sparkles, SlidersHorizontal, Stethoscope, Sun, TicketCheck, Undo2, UserRound, Users, Wallet,
  Anchor, Camera, Compass, Flag, Fuel, Gauge, Navigation, Sailboat, Ship, Siren, Snowflake, Truck, Waves, Wrench,
  Building2, Factory, Package, Ruler, Store, Warehouse, Search,
  Banknote, Calculator, DraftingCompass, Gavel, HardHat, Laptop, Lightbulb, PenLine, TriangleAlert,
  Bandage, Dumbbell, Footprints, Plus, Utensils, FolderOpen,
  PawPrint, Dog, Cat, Syringe, Fingerprint, Network, Layers, ShieldAlert,
} from "lucide-react";

// Τα εικονίδια των σελίδων ασφάλισης αναφέρονται στα αρχεία περιεχομένου με το όνομά τους.
export const ICONS = {
  Accessibility, Activity, Baby, BedDouble, Briefcase, CalendarClock, Car, Check, ClipboardList, CloudRain, Coins,
  Droplets, FileCheck2, FileText, Flame, Globe, GraduationCap, Hammer, Heart, HeartPulse, Headset, History, Home,
  Hospital, KeyRound, Landmark, LifeBuoy, Lock, Luggage, MapPin, Mountain, Phone, Pill, Plane, Receipt, Repeat, Route, Scale,
  ShieldCheck, Sofa, Sparkles, SlidersHorizontal, Stethoscope, Sun, TicketCheck, Undo2, UserRound, Users, Wallet,
  Anchor, Camera, Compass, Flag, Fuel, Gauge, Navigation, Sailboat, Ship, Siren, Snowflake, Truck, Waves, Wrench,
  Building2, Factory, Package, Ruler, Store, Warehouse, Search,
  Banknote, Calculator, DraftingCompass, Gavel, HardHat, Laptop, Lightbulb, PenLine, TriangleAlert,
  Bandage, Dumbbell, Footprints, Plus, Utensils, FolderOpen,
  PawPrint, Dog, Cat, Syringe, Fingerprint, Network, Layers, ShieldAlert,
};

export const iconFor = (name) => ICONS[name] ?? ShieldCheck;

import {
  AlertTriangle, BookOpen, Code2, FileText, Globe, HelpCircle, Lightbulb,
  MessageSquare, Star, Wrench, Zap, type LucideIcon,
} from "lucide-react";

const icons = new Map<string, LucideIcon>([
  ["Easy Introduction", Lightbulb], ["Introduction", Lightbulb],
  ["What is it?", HelpCircle], ["Why it is important?", Star],
  ["How it works", Wrench], ["Real-world example", Globe],
  ["Code example", Code2], ["Worked example", Code2],
  ["Key advantages", Zap], ["Common mistakes", AlertTriangle],
  ["Interview questions", MessageSquare], ["Quick summary", FileText],
  ["FAQ", HelpCircle], ["Summary", FileText], ["Best Practices", Star],
  ["Try it yourself", Wrench], ["Trace the result", FileText],
]);

export function getSectionIcon(title: string) {
  return icons.get(title) ?? BookOpen;
}

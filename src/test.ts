import dayjs from "dayjs";
import { parseToday, buildWindow, inWindow } from "./index.ts";

const now = dayjs();

// 1. parseToday
const t = parseToday(now, "14:30:00");
console.log("parseToday:", t?.format("YYYY-MM-DD HH:mm:ss"));

// 2. buildWindow
const { start, end } = buildWindow("09:00:00", "17:00:00");
console.log("Window start:", start?.format());
console.log("Window end:", end?.format());

// 3. inWindow
const status = inWindow(now, start, end);
console.log("Is now in window?", status);

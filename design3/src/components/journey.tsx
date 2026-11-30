"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";
import { Closing } from "./closing";
import { Guide } from "./guide";
import { GuideNeedle } from "./guide-needle";
import { Picker } from "./picker";
import { Proof } from "./proof";

/** The home page. The visitor's matched service is carried through to the end. */
export function Journey() {
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <>
      <main>
        <Picker choice={choice} onChoose={setChoice} />
        <Proof />
        <Guide />
        <Closing tall title={choice === null ? "Your route starts here." : <>Start with <em>{SERVICES[choice].name}.</em></>} />
      </main>
      <GuideNeedle />
    </>
  );
}

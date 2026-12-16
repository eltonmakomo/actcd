import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Countdown } from "@/components/site/Countdown";

vi.mock("@/lib/i18n", () => ({ useLang: () => ({ fr: false }) }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Rescheduled conference countdown", () => {
  it("counts down to 22 April 2027 at the existing 08:00 Nairobi start", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-04-21T05:00:00Z"));
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    render(<Countdown />);

    const countdown = screen.getByLabelText("Conference countdown");
    const days = within(countdown).getByText("Days").parentElement!;
    const hours = within(countdown).getByText("Hours").parentElement!;
    expect(within(days).getByText("01")).toBeInTheDocument();
    expect(within(hours).getByText("00")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(86_400_000));
    expect(within(days).getByText("00")).toBeInTheDocument();
  });
});
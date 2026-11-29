/** Consent flow in plain words. Pure, no UI. Runs in the browser only. */

export type Status = "NONE" | "ASKED" | "ACCEPTED" | "DECLINED" | "WITHDRAWN";
export type Role = "buyer" | "owner";
export interface Machine {
  status: Status;
  shared: boolean;
}

export const START: Machine = { status: "NONE", shared: false };

export type ActionId = "ask" | "withdraw" | "accept" | "decline" | "share";

export const STEPS: { id: "ASKED" | "ACCEPTED" | "DECLINED" | "WITHDRAWN" | "SHARED"; label: string }[] = [
  { id: "ASKED", label: "Asked" },
  { id: "ACCEPTED", label: "Accepted" },
  { id: "DECLINED", label: "Declined" },
  { id: "WITHDRAWN", label: "Withdrawn" },
  { id: "SHARED", label: "Shared" },
];

export const currentStep = (m: Machine): string | null => (m.shared ? "SHARED" : m.status === "NONE" ? null : m.status);

export const ACTIONS: Record<Role, { id: ActionId; label: string }[]> = {
  buyer: [
    { id: "ask", label: "Ask for contact" },
    { id: "withdraw", label: "Withdraw" },
  ],
  owner: [
    { id: "accept", label: "Accept" },
    { id: "decline", label: "Decline" },
    { id: "share", label: "Share contact" },
  ],
};

/** Whether an action can be taken right now. */
export function canAct(m: Machine, id: ActionId): boolean {
  switch (id) {
    case "ask":
      return m.status === "NONE" || m.status === "DECLINED" || m.status === "WITHDRAWN";
    case "withdraw":
    case "accept":
    case "decline":
      return m.status === "ASKED";
    case "share":
      return m.status === "ACCEPTED" && !m.shared;
  }
}

export function act(m: Machine, id: ActionId): Machine {
  if (!canAct(m, id)) return m;
  switch (id) {
    case "ask":
      return { status: "ASKED", shared: false };
    case "withdraw":
      return { status: "WITHDRAWN", shared: false };
    case "accept":
      return { status: "ACCEPTED", shared: false };
    case "decline":
      return { status: "DECLINED", shared: false };
    case "share":
      return { ...m, shared: true };
  }
}

/** One line of what just happened, or what is waiting, for the caption. */
export function sentence(m: Machine): string {
  if (m.shared) return "Shared. Both sides now see each other's phone and email.";
  switch (m.status) {
    case "NONE":
      return "No request yet. Both numbers stay hidden.";
    case "ASKED":
      return "Asked. The owner decides. Nothing is visible yet.";
    case "ACCEPTED":
      return "Accepted. The buyer can message the owner. Numbers stay hidden until the owner shares.";
    case "DECLINED":
      return "Declined. Nothing was shared. The buyer can ask again later.";
    case "WITHDRAWN":
      return "Withdrawn. The buyer changed their mind. Nothing was shared.";
  }
}

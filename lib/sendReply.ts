export type Reply =
  | { type: "rsvp"; name: string; attending: "yes" | "no"; guests: number }
  | { type: "wish"; name: string; message: string };

/**
 * Called when a guest sends an RSVP or a wish. Returns true once the reply is safely stored.
 *
 * NOT CONNECTED YET: like the original page, nothing is stored and the guest is told so.
 * Connect a database, spreadsheet or email service here.
 */
export async function sendReply(reply: Reply): Promise<boolean> {
  window.dispatchEvent(new CustomEvent(`invite:${reply.type}`, { detail: reply })); // gold burst and petals
  return false;
}

/** Shake an empty required field and put the cursor in it. */
export function flagEmpty(field: HTMLInputElement | HTMLTextAreaElement) {
  field.focus();
  field.classList.add("bad");
  setTimeout(() => field.classList.remove("bad"), 1400);
}

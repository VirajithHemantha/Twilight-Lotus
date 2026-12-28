/* Everything guests read is here: edit this file to change the invitation. */

export type BlockId = "intro" | "invitation" | "family" | "countdown" | "schedule" | "dress" | "venue" | "rsvp" | "wishes";

type Parents = { father: string; mother: string };
type ScheduleItem = { time: string; title: string; place?: string; note?: string };

export const invitation = {
  names: { one: "Dhanuka", two: "Ama", joiner: "&", fullOne: "Dhanuka", fullTwo: "Ama" },

  /** Date and time of the ceremony, YYYY-MM-DDTHH:MM. Also drives the countdown. */
  date: "2027-03-27T09:00",

  /** Cards in the order they appear. Add "intro", "family" or "dress" to show those too. */
  blocks: ["invitation", "countdown", "schedule", "venue", "rsvp", "wishes"] as BlockId[],

  music: "/music/layama-piruna.mp3",

  text: {
    openHint: "Tap to open your invitation",
    eyebrow: "Wedding Invitation",
    introTitle: "A Story Written in Love",
    intro:
      "What began as two separate journeys has blossomed into one beautiful story. With hearts full of gratitude and excitement, we look forward to beginning our next chapter together.",
    inviteTitle: "Together with their families",
    hosts: "With the blessings of our beloved parents",
    message:
      "We joyfully invite you to share in the celebration of our marriage. Your love and presence will make our day complete.",
    familyTitle: "With the Blessings of Our Families",
    countdownTitle: "Save the Date",
    scheduleTitle: "The Day’s Timeline",
    dressTitle: "Dressed for the Occasion",
    dress: "Traditional or formal",
    venueTitle: "Where We Celebrate",
    directionsButton: "Get Directions",
    rsvpTitle: "Will You Join Us?",
    rsvpNote:
      "It would be our greatest joy to celebrate this day with you. Kindly reply by 22 January 2027.",
    nameLabel: "Your full name",
    guestsLabel: "Seats to reserve",
    rsvpYes: "Gladly accept",
    rsvpNo: "Sadly decline",
    rsvpButton: "Confirm my reply",
    wishesTitle: "Your Warm Wishes",
    wishLabel: "Your blessing",
    wishPlaceholder: "Share a wish for our journey together…",
    wishesButton: "Send with love",
    closing: "Thank you · See you there",
    notSent: "This preview cannot send your response.",
  },

  venue: {
    name: "Cinnamon Lakeside Colombo",
    address: "115 Sir Chittampalam A. Gardiner Mawatha, Colombo 02",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cinnamon+Lakeside+Colombo",
  },

  schedule: [
    { time: "8:30 AM", title: "Guest Arrival" },
    { time: "9:00 AM", title: "Wedding Begins" },
    { time: "9:15 AM", title: "Engagement" },
    { time: "9:45 AM", title: "Poruwa Ceremony" },
    { time: "3:30 PM", title: "Going Away" },
    { time: "4:00 PM", title: "End of Celebration" },
  ] as ScheduleItem[],

  family: {
    one: { father: "Mr. Asoka Senanayake", mother: "Mrs. Malini Senanayake" } as Parents,
    two: { father: "Mr. Lalith Abeywardena", mother: "Mrs. Chandrika Abeywardena" } as Parents,
  },

  rsvp: { maxGuests: 2 },
};

export const coupleNames = `${invitation.names.one} ${invitation.names.joiner} ${invitation.names.two}`;

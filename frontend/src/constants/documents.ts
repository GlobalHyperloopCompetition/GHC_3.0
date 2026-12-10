// Content for the /documents page: key dates, document links and per-track requirements.
// Update deadlines and Google Drive links here.

export const registerUrl = "https://forms.gle/jgFNPaJzrB8H8jyM6";

export const dates = [
  { d: "Sun 8 Nov", t: "Registration opens" },
  { d: "Wed 25 Nov", t: "Registration closes" },
  { d: "Tue 8 Dec", t: "DPD, PDS, RPD due" },
  { d: "Mon 21 Dec", t: "SBT due" },
  { d: "Thu 24 Dec", t: "CDR, FDS, FRR due" },
  { d: "Mon 28 Dec", t: "Paperwork due" },
  { d: "4 to 6 Jan 2027", t: "GHC 3.0, IIT Madras" },
];

export const startDocs = [
  {
    title: "Participation Guide",
    what: "Steps for each track, forms and FAQ.",
    file: "https://drive.google.com/file/d/1I-VRy2TOh8JHgH9rI_b-I78pNAX-1S4r/view?usp=sharing",
  },
  {
    title: "Competition Framework",
    what: "Rules, schedule, event days, scoring overview, code of conduct.",
    file: "https://drive.google.com/file/d/1ZURSjs3iq869QEnNlVib1AkAaY2OjpFe/view?usp=sharing",
  },
  {
    title: "Terms & Conditions",
    what: "Fee, insurance, liability, conduct. Signed copy due 28 Dec.",
    file: "https://drive.google.com/file/d/1Byc25sAgyZxvUBG7aS5DqWrTttrk-l3N/view?usp=sharing",
  },
];

export const trackData = [
  {
    id: "demonstration",
    name: "Demonstration",
    line: "Bring a pod or subsystem and run it outdoors under safety supervision.",
    steps: [
      {
        code: "DPD",
        full: "Demonstration Proposal Document",
        due: "Tue 8 Dec",
        what: "Your proposal: what you will bring and demonstrate.",
        pages: "6 pages per subsystem group, 24 in total",
        guide: "https://drive.google.com/file/d/10L3fs21eNY0b342vM7fDhPuOmjWr3yNF/view?usp=sharing",
        submit: "https://forms.gle/Hmt2yquJDyNMwRbB8",
      },
      {
        code: "SBT",
        full: "Safety Briefing and Testing Document",
        due: "Mon 21 Dec",
        what: "Tests done, DPS compliance, procedures, datasheets.",
        pages: "40 pages in total",
        guide: "https://drive.google.com/file/d/1lISuZEYfpINBGWGQzG0F87q7w0gSC3Gj/view?usp=sharing",
        submit: "https://forms.gle/cExvB9raTg7nD6AZ9",
      },
      {
        code: "CDR",
        full: "Comprehensive Demonstration Report",
        due: "Thu 24 Dec",
        what: "Full design, analysis, safety case, track and logistics.",
        pages: "80 pages in total, appendix up to 20 more",
        guide: "https://drive.google.com/file/d/1gJ_QpFm0rmr9AwZyPkGPLbaK1F0hEBFq/view?usp=sharing",
        submit: "https://forms.gle/ATiYcv1Ndk23icRbA",
      },
    ],
    reference: [
      {
        title: "DPS",
        what: "Demonstration Procedures & Safety: the safety requirements your pod must meet.",
        file: "https://drive.google.com/file/d/1Q0umd27C4AGldPCS-B4wEQlQLEhPXY42/view?usp=sharing",
      },
      {
        title: "Scrutineering Procedures",
        what: "Inspection stages and checks, 4 to 6 Jan. Bring 3 printed copies of CDR and SBT.",
        file: "https://drive.google.com/file/d/1bwcoNlYCIz-qIY5rs-vA9M1DB9coNfjg/view?usp=sharing",
      },
    ],
    note:
      "Want to use the GHC Tube? Tell us in the registration form. Custom tracks can be up to 30 m.",
  },
  {
    id: "designx",
    name: "DesignX Blueprint",
    line: "Design a Hyperloop system on paper and defend it before the jury.",
    steps: [
      {
        code: "PDS",
        full: "Preliminary Design Submission",
        due: "Tue 8 Dec",
        what: "Your first design: concept, subsystems, safety, plan.",
        pages: "2 pages for the introduction and 6 pages per subsystem group, 26 in total",
        guide: "https://drive.google.com/file/d/1p0ilQlWY9gkWpe9NqwTgYLP-sm54CJge/view?usp=sharing",
        submit: "https://forms.gle/FEweW1zvfZ5WhkKo8",
      },
      {
        code: "FDS",
        full: "Final Design Submission",
        due: "Thu 24 Dec",
        what: "The complete design with analysis, budget and risks.",
        pages: "90 pages in total",
        guide: "https://drive.google.com/file/d/1rSPfoKr8hdpK_8Jp17dujBSiRyZHHcZ9/view?usp=sharing",
        submit: "https://forms.gle/ZWFrvLpBEGpbUot59",
      },
    ],
    reference: [],
    note: "",
  },
  {
    id: "innoquest",
    name: "Hyperloop Innoquest",
    line: "Research an open Hyperloop question and present what you found.",
    steps: [
      {
        code: "RPD",
        full: "Research Proposal Document",
        due: "Tue 8 Dec",
        what: "Problem, category, method and expected outcome. One per topic.",
        pages: "10 pages",
        guide: "https://drive.google.com/file/d/1cG9N_3mJVMnt235acFkQM2RaexJXebDO/view?usp=sharing",
        submit: "https://forms.gle/eFf1RaxJxSkvaURy9",
      },
      {
        code: "FRR",
        full: "Final Research Report",
        due: "Thu 24 Dec",
        what: "Findings and conclusions. One per topic.",
        pages: "40 pages",
        guide: "https://drive.google.com/file/d/1M3sBRFSJBaIo9uQfK9zJVaVXwIoQZw98/view?usp=sharing",
        submit: "https://forms.gle/P6vAtKWCHvpCUhUE8",
      },
    ],
    reference: [
      {
        title: "Innoquest Research Topics",
        what: "Priority topics to choose from. You may propose your own.",
        file: "https://drive.google.com/file/d/1zoep1XV7zl3tlb-NyY0MKNkkrVYIej3b/view?usp=sharing",
      },
    ],
    note: "",
  },
];

export const allTeams = [
  {
    title: "Evaluation and Awarding Criteria",
    what: "How each track is scored out of 100, awards and ties.",
    file: "https://drive.google.com/file/d/1OsTyg7cZzr3cBtBSLk2kywgvPf_10TQV/view?usp=sharing",
  },
  {
    title: "Letter of Promise, T&C and insurance proof",
    what: "Signed upload. The Letter of Promise is in the Competition Framework.",
    due: "Mon 28 Dec",
    file: null,
    submit: null,
    submitLabel: "Upload",
  },
  {
    title: "Participant list and logistics",
    what: "Member details, faculty advisor, arrival and departure, accommodation, pod transport.",
    due: "Mon 28 Dec",
    file: null,
    submit: null,
    submitLabel: "Submit",
  },
];

export const laterDocs = [
  { title: "Presentation Guidelines", when: "15 Dec" },
  { title: "Event Guide", when: "15 Dec" },
];

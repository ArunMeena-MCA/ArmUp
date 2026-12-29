// Form fields for each list the admin page manages. Limits and rules are enforced
// by backend/utils/contentStore.js; keep the field names in sync with it.
export const COLLECTIONS = [
  {
    key: "members",
    label: "Team",
    singular: "team member",
    note: "Shown as moving cards under the co-founders. The row starts moving once there are enough cards to fill it.",
    summary: (item) => item.designation,
    fields: [
      { name: "name", label: "Full name", required: true, maxLength: 80 },
      { name: "designation", label: "Designation", required: true, maxLength: 120, placeholder: "Backend Engineer" },
      { name: "currentJob", label: "Current role", maxLength: 160, placeholder: "Software Engineer at Company" },
      { name: "education", label: "Education", maxLength: 160 },
      { name: "achievements", label: "Achievements", as: "textarea", rows: 4, list: true, hint: "One per line, up to 6." },
      { name: "linkedin", label: "LinkedIn link", type: "url", placeholder: "https://" },
      { name: "github", label: "GitHub link", type: "url", placeholder: "https://" },
      { name: "website", label: "Website link", type: "url", placeholder: "https://" },
    ],
  },
  {
    key: "partners",
    label: "Partners",
    singular: "partner",
    note: "The Partners section appears on the site once there is at least one.",
    summary: (item) => item.website,
    fields: [
      { name: "name", label: "Company name", required: true, maxLength: 80 },
      { name: "website", label: "Website link", type: "url", placeholder: "https://" },
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    note: "The Testimonials section appears on the site once there is at least one.",
    summary: (item) => item.quote,
    fields: [
      { name: "quote", label: "Quote", as: "textarea", rows: 4, required: true, maxLength: 600 },
      { name: "name", label: "Client name", required: true, maxLength: 80 },
      { name: "role", label: "Role and company", maxLength: 120 },
    ],
  },
];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function VolunteerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

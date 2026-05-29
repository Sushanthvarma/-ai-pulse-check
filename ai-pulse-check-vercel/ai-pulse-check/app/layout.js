export const metadata = {
  title: "AI Pulse Check — by Sushanth Varma",
  description: "A dynamic AI assessment that benchmarks you against live industry data and delivers a personalised maturity report.",
  openGraph: {
    title: "AI Pulse Check",
    description: "Take a 3-minute AI assessment and get benchmarked against live industry data.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

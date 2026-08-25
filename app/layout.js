import "./globals.css";

export const metadata = {
  title: "Siddu's Cafe | For the love of sip n slice",
  description:
    "Siddu's Cafe — fries, sandwiches, pizzas, pasta, desserts, moctails, lassis, milkshakes and cold coffee. Order on WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;0,700;1,500&family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}

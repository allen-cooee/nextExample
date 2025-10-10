export async function generateStaticParams() {
  // You can fetch this from a CMS, an API, or just define it here.
  const locales = ['en', 'pl', 'de'];

  return locales.map((locale) => ({
    locale: locale,
  }));
}

// Ensure the rest of your page component is present
export default function VirtualMobileNumberPage({ params }) {
  // const { locale } = params;
  // Your page logic here...
  return (
    <div>
      <h1>Virtual Mobile Number for Poland</h1>
      {/* <p>Current locale: {locale}</p> */}
    </div>
  );
}